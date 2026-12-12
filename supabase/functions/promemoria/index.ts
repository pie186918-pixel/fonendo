// Funzione Supabase "promemoria": manda i promemoria gentili di Fonendo.
// La chiama il database ogni 10 minuti (pg_cron). Regole:
// - al massimo una notifica al giorno, all'ora scelta (tra le 8 e le 21), solo se quel giorno non hai studiato;
// - se non studi da più di 3 giorni arriva a giorni alterni, da più di 7 una volta a settimana, dopo 30 giorni si ferma;
// - niente se l'utente le ha spente o messe in pausa.
// Con {"test": true} e il login dell'utente manda subito una notifica di prova solo a lui.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

async function chiavi() {
  const { data } = await sb.from("push_keys").select("public_key, private_key").eq("id", 1).maybeSingle();
  if (data) return data;
  const v = webpush.generateVAPIDKeys();
  const row = { id: 1, public_key: v.publicKey, private_key: v.privateKey };
  const { error } = await sb.from("push_keys").insert(row);
  if (error) { // creata nel frattempo da un'altra chiamata
    const again = await sb.from("push_keys").select("public_key, private_key").eq("id", 1).single();
    return again.data!;
  }
  return row;
}

function oraLocale(tz: string) {
  let p: Record<string, string> = {};
  try {
    for (const x of new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date())) p[x.type] = x.value;
  } catch { return oraLocale("Europe/Rome"); }
  return { data: `${p.year}-${p.month}-${p.day}`, minuti: Number(p.hour) * 60 + Number(p.minute) };
}
const giorni = (a: string, b: string) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400000);

async function invia(subs: any[], msg: unknown) {
  let ok = 0;
  for (const s of subs) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(msg), { TTL: 6 * 3600, urgency: "low" });
      ok++;
    } catch (e: any) {
      if (e && (e.statusCode === 404 || e.statusCode === 410)) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
      else console.error("invio fallito", e?.statusCode, e?.body || String(e));
    }
  }
  return ok;
}

function messaggio(prog: any, corsi: any[], lezioni: any[], assenza: number) {
  const ripasso = Array.isArray(prog?.review) ? prog.review.length : 0;
  if (ripasso > 0) return { title: "Fonendo", body: `Hai ${ripasso} ${ripasso === 1 ? "domanda" : "domande"} da ripassare: bastano un paio di minuti.`, url: "./" };
  const fatte = prog?.done || {};
  let scelto = corsi.find(c => { const ls = lezioni.filter(l => l.course_id === c.id); return ls.some(l => fatte[l.id]) && ls.some(l => !fatte[l.id]); })
    || corsi.find(c => lezioni.some(l => l.course_id === c.id && !fatte[l.id]));
  if (!scelto) return { title: "Fonendo", body: "Due minuti per ripassare? Le tue lezioni sono lì quando vuoi.", url: "./" };
  const prossima = lezioni.filter(l => l.course_id === scelto.id && !fatte[l.id]).sort((a, b) => a.position - b.position)[0];
  return assenza >= 3
    ? { title: "Fonendo", body: `Riprendi da dove eri rimasto: «${prossima.name}», corso ${scelto.name}.`, url: "./" }
    : { title: "Fonendo", body: `La lezione «${prossima.name}» ti aspetta nel corso ${scelto.name}.`, url: "./" };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const k = await chiavi();
    webpush.setVapidDetails("mailto:fonendo.app@gmail.com", k.public_key, k.private_key);
    const body = await req.json().catch(() => ({}));

    // Notifica di prova chiesta dall'utente dall'app
    if (body && body.test) {
      const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
      const { data: u } = await sb.auth.getUser(token);
      if (!u?.user) return json({ error: "Serve il login" }, 401);
      const { data: subs } = await sb.from("push_subscriptions").select("*").eq("user_id", u.user.id);
      const n = await invia(subs || [], { title: "Fonendo", body: "Prova riuscita: i promemoria arriveranno così, al massimo uno al giorno.", url: "./" });
      return json({ inviate: n });
    }

    const { data: imp } = await sb.from("notif_settings").select("*").eq("enabled", true);
    if (!imp?.length) return json({ inviate: 0 });
    const ids = imp.map(s => s.user_id);
    const [{ data: subs }, { data: progs }, { data: corsi }, { data: lezioni }] = await Promise.all([
      sb.from("push_subscriptions").select("*").in("user_id", ids),
      sb.from("progress").select("user_id, done, review, days").in("user_id", ids),
      sb.from("courses").select("id, name, position").order("position"),
      sb.from("lessons").select("id, course_id, name, position"),
    ]);
    let tot = 0;
    for (const s of imp) {
      const mie = (subs || []).filter(x => x.user_id === s.user_id);
      if (!mie.length) continue;
      const { data: oggi, minuti } = oraLocale(s.tz || "Europe/Rome");
      if (s.pausa_fino && oggi <= s.pausa_fino) continue;
      if (s.ultimo_invio === oggi) continue;
      const [h, m] = String(s.ora).split(":").map(Number);
      const target = h * 60 + m;
      if (minuti < target || minuti > Math.min(target + 59, 21 * 60 + 59) || minuti < 8 * 60) continue;
      const prog = (progs || []).find(p => p.user_id === s.user_id);
      const days: string[] = Array.isArray(prog?.days) ? prog.days : [];
      if (days.includes(oggi)) continue; // oggi ha già studiato
      const ultimoStudio = days.length ? days.slice().sort().pop()! : String(s.created_at).slice(0, 10);
      const assenza = giorni(ultimoStudio, oggi);
      const dalUltimoInvio = s.ultimo_invio ? giorni(s.ultimo_invio, oggi) : 999;
      if (assenza > 30) continue;
      if (assenza > 7 && dalUltimoInvio < 7) continue;
      if (assenza > 3 && dalUltimoInvio < 2) continue;
      const n = await invia(mie, messaggio(prog, corsi || [], lezioni || [], assenza));
      if (n) { tot += n; await sb.from("notif_settings").update({ ultimo_invio: oggi }).eq("user_id", s.user_id); }
    }
    return json({ inviate: tot });
  } catch (e) {
    console.error(e);
    return json({ error: String(e) }, 500);
  }
});
