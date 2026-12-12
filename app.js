(() => {
'use strict';
const CFG = window.VETLINGO_CONFIG || {};
const DEMO = !(CFG.supabaseUrl && CFG.supabaseAnonKey);
// Leggo l'indirizzo PRIMA che Supabase lo ripulisca: serve per capire se arriviamo da un link "password dimenticata" o da un link scaduto
const INIT_URL = location.hash + '&' + location.search;
let RECOVERY = /type=recovery/.test(INIT_URL);
const AUTH_ERR = (() => { const m = INIT_URL.match(/error_code=([^&]+)/) || INIT_URL.match(/error=([^&]+)/); return m ? decodeURIComponent(m[1]) : ''; })();
const sb = !DEMO && window.supabase ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { flowType: 'implicit', detectSessionInUrl: true, persistSession: true } }) : null;

// ---------- utilità ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '';
const md = s => esc(s).split(/\n{2,}/).map(p => '<p>' + p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>') + '</p>').join('');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dayKey(new Date());
const clone = o => JSON.parse(JSON.stringify(o));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id' + Date.now() + Math.random().toString(16).slice(2));
const ICON = {
  fire: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-9z" fill="#ff8a1f"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="#ffc400"/></svg>',
  rev: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 2.3 5.7M4 18v-6h6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" fill="currentColor"/></svg>'
};

// ---------- stato ----------
let user = null, profile = null, courses = [], P = { xp: 0, done: {}, review: [], days: [] };
let view = 'home', edCourse = null, edLesson = null;
const isEditor = () => DEMO || (profile && (profile.role === 'gestore' || profile.role === 'admin'));
const isAdmin = () => !DEMO && profile && profile.role === 'admin';

// ---------- dati: demo (browser) ----------
const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
function demoCourses() {
  const saved = LS.get('vetlingo-demo-courses', null);
  if (saved) return saved;
  return (window.SEED_COURSES || []).map((c, ci) => ({ id: c.id, name: c.name, description: c.description, color: c.color, position: ci, sources: c.sources,
    lessons: c.lessons.map((l, li) => ({ id: c.id + '-' + li, course_id: c.id, name: l.name, position: li, steps: l.steps })) }));
}

// ---------- dati: API ----------
const api = {
  async loadCourses() {
    if (DEMO) return demoCourses();
    const [c, l] = await Promise.all([
      sb.from('courses').select('*').order('position'),
      sb.from('lessons').select('*').order('position')
    ]);
    if (c.error) throw c.error; if (l.error) throw l.error;
    return c.data.map(x => ({ ...x, lessons: l.data.filter(y => y.course_id === x.id) }));
  },
  async saveCourse(c) {
    if (DEMO) { const all = demoCourses(); const i = all.findIndex(x => x.id === c.id); const keep = i >= 0 ? all[i].lessons : []; const row = { ...c, lessons: keep }; if (i >= 0) all[i] = row; else all.push(row); LS.set('vetlingo-demo-courses', all); return; }
    const { lessons, ...row } = c; row.updated_at = new Date().toISOString();
    const r = await sb.from('courses').upsert(row); if (r.error) throw r.error;
  },
  async deleteCourse(id) {
    if (DEMO) { LS.set('vetlingo-demo-courses', demoCourses().filter(x => x.id !== id)); return; }
    const r = await sb.from('courses').delete().eq('id', id); if (r.error) throw r.error;
  },
  async saveLesson(l) {
    if (DEMO) { const all = demoCourses(); const c = all.find(x => x.id === l.course_id); const i = c.lessons.findIndex(x => x.id === l.id); if (i >= 0) c.lessons[i] = l; else c.lessons.push(l); c.lessons.sort((a, b) => a.position - b.position); LS.set('vetlingo-demo-courses', all); return l; }
    const row = { ...l, updated_at: new Date().toISOString() };
    const r = await sb.from('lessons').upsert(row).select().single(); if (r.error) throw r.error; return r.data;
  },
  async deleteLesson(l) {
    if (DEMO) { const all = demoCourses(); const c = all.find(x => x.id === l.course_id); c.lessons = c.lessons.filter(x => x.id !== l.id); LS.set('vetlingo-demo-courses', all); return; }
    const r = await sb.from('lessons').delete().eq('id', l.id); if (r.error) throw r.error;
  },
  async loadProgress() {
    if (DEMO) return LS.get('vetlingo-demo-progress', null);
    const r = await sb.from('progress').select('*').eq('user_id', user.id).maybeSingle();
    if (r.error) throw r.error; return r.data;
  },
  async saveProgress() {
    if (DEMO) { LS.set('vetlingo-demo-progress', P); return; }
    const r = await sb.from('progress').upsert({ user_id: user.id, xp: P.xp, done: P.done, review: P.review, days: P.days, updated_at: new Date().toISOString() });
    if (r.error) console.warn(r.error);
  },
  async listProfiles() { const r = await sb.from('profiles').select('*').order('created_at'); if (r.error) throw r.error; return r.data; },
  async setRole(id, role) { const r = await sb.rpc('set_role', { target: id, new_role: role }); if (r.error) throw r.error; }
};
let saveTimer = null;
const saveProgress = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => api.saveProgress(), 400); };

// ---------- avvio e login ----------
async function boot() {
  if (!DEMO && !sb) { $('app').innerHTML = '<p class="wrap" style="padding-top:40px">Non riesco a caricare Supabase. Controlla la connessione e ricarica la pagina.</p>'; return; }
  if (DEMO) { await afterLogin(); return; }
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === 'PASSWORD_RECOVERY') { RECOVERY = true; renderAuth('newpass'); return; }
    if (ev === 'SIGNED_OUT') { user = null; profile = null; renderAuth('login'); }
  });
  const { data } = await sb.auth.getSession();
  if (location.hash && /access_token|error/.test(location.hash)) history.replaceState(null, '', location.pathname);
  if (RECOVERY && data.session) { renderAuth('newpass'); return; }
  if (data.session) { user = data.session.user; await afterLogin(); return; }
  if (AUTH_ERR) { renderAuth('reset', AUTH_ERR === 'otp_expired' || /expired|invalid/i.test(AUTH_ERR) ? 'Il link è scaduto o è già stato usato. Chiedine uno nuovo qui sotto.' : 'Il link non ha funzionato (' + AUTH_ERR + '). Riprova.'); $('aMsg').className = 'msg err'; return; }
  renderAuth('login');
}

function renderAuth(mode, note) {
  const titles = { login: 'Accedi', signup: 'Crea un account', reset: 'Recupera la password', newpass: 'Scegli la nuova password' };
  $('app').innerHTML = `<div class="auth"><h1>Fonendo</h1><p class="sub">Veterinaria per cani e gatti, una lezione alla volta.</p>
  <form class="panel" id="authForm"><h2 style="font-size:26px">${titles[mode]}</h2>
   ${mode === 'signup' ? '<label for="aName">Nome</label><input id="aName" autocomplete="name" required>' : ''}
   ${mode !== 'newpass' ? '<label for="aEmail">Email</label><input id="aEmail" type="email" autocomplete="email" required>' : ''}
   ${mode !== 'reset' ? `<label for="aPass">Password</label><input id="aPass" type="password" minlength="6" autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}" required>` : ''}
   <div style="margin-top:18px"><button class="go" type="submit">${{ login: 'Entra', signup: 'Registrati', reset: 'Mandami il link', newpass: 'Salva password' }[mode]}</button></div>
   <div class="msg" id="aMsg">${note ? esc(note) : ''}</div>
  </form>
  <div class="row" style="justify-content:space-between;margin-top:8px">
   ${mode === 'login' ? '<button class="link" data-m="signup">Non hai un account? Registrati</button><button class="link" data-m="reset">Password dimenticata?</button>' : '<button class="link" data-m="login">Torna all\'accesso</button>'}
  </div></div>`;
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => renderAuth(b.dataset.m));
  $('authForm').onsubmit = async e => {
    e.preventDefault();
    const m = $('aMsg'); m.className = 'msg'; m.textContent = 'Un attimo…';
    const email = $('aEmail')?.value.trim(), pass = $('aPass')?.value;
    try {
      if (mode === 'login') { const r = await sb.auth.signInWithPassword({ email, password: pass }); if (r.error) throw r.error; user = r.data.user; await afterLogin(); }
      if (mode === 'signup') {
        const r = await sb.auth.signUp({ email, password: pass, options: { data: { display_name: $('aName').value.trim() }, emailRedirectTo: location.origin + location.pathname } });
        if (r.error) throw r.error;
        if (r.data.session) { user = r.data.user; await afterLogin(); }
        else { m.className = 'msg okm'; m.textContent = 'Fatto! Controlla la tua email e clicca il link di conferma, poi accedi.'; }
      }
      if (mode === 'reset') { const r = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); if (r.error) throw r.error; m.className = 'msg okm'; m.textContent = 'Ti ho mandato un link per cambiare la password.'; }
      if (mode === 'newpass') { const r = await sb.auth.updateUser({ password: pass }); if (r.error) throw r.error; RECOVERY = false; history.replaceState(null, '', location.pathname); user = r.data.user; await afterLogin(); }
    } catch (err) { m.className = 'msg err'; m.textContent = traduci(err); }
  };
}
function traduci(err) {
  const t = String(err && err.message || err);
  if (/Invalid login/i.test(t)) return 'Email o password sbagliate.';
  if (/Email not confirmed/i.test(t)) return 'Devi prima confermare l\'email: cerca il messaggio di Supabase nella posta.';
  if (/already registered/i.test(t)) return 'Questa email ha già un account: prova ad accedere.';
  if (/at least 6/i.test(t)) return 'La password deve avere almeno 6 caratteri.';
  if (/rate limit/i.test(t)) return 'Troppi tentativi: aspetta qualche minuto.';
  return 'Errore: ' + t;
}

async function afterLogin() {
  $('app').innerHTML = '<p class="wrap" style="padding-top:40px">Caricamento dei corsi…</p>';
  try {
    if (!DEMO) {
      const r = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
      profile = r.data || { role: 'studente', email: user.email };
    }
    courses = await api.loadCourses();
    const p = await api.loadProgress();
    if (p) P = { xp: p.xp || 0, done: p.done || {}, review: p.review || [], days: p.days || [] };
  } catch (err) { $('app').innerHTML = `<p class="wrap" style="padding-top:40px">Non riesco a caricare i dati: ${esc(err.message || err)}</p>`; return; }
  route();
  if (needsWelcome()) openWelcome(maybeShowAppSheet); else maybeShowAppSheet();
  syncPush();
}

// ---------- navigazione ----------
function route() {
  const h = location.hash.replace('#', '');
  view = h === 'editor' && isEditor() ? 'editor' : h === 'utenti' && isAdmin() ? 'utenti' : 'home';
  if (view === 'home') renderHome();
  if (view === 'editor') renderEditor();
  if (view === 'utenti') renderUsers();
}
window.addEventListener('hashchange', () => { if (DEMO || user) route(); });

function header() {
  const name = DEMO ? 'Modalità demo' : esc(profile?.display_name || profile?.email || user?.email || '');
  const role = DEMO ? '' : ` · ${esc(profile?.role || 'studente')}`;
  return `<header class="top wrap"><div class="topbar"><div><h1>Fonendo</h1><p class="sub">Cani e gatti. ${name}${role}</p></div>
  <div class="stats">
   <span class="chip" title="Giorni di fila">${ICON.fire}${streak()}&nbsp;${streak() === 1 ? 'giorno' : 'giorni'}</span>
   <span class="chip vchip" id="vChip" title="${vite() < MAX_VITE ? 'Prossima vita tra ' + prossimaVita() : 'Vite piene'}">${ICON.heart}<b>${vite()}</b></span>
   <span class="chip" title="Punti esperienza">${ICON.star}${P.xp}&nbsp;XP</span>
   <button class="chip" id="revBtn" ${P.review.length ? '' : 'disabled'}>${ICON.rev}Ripasso (${P.review.length})</button>
  </div></div>
  <nav class="nav">
   <a class="chip ${view === 'home' ? 'on' : ''}" href="#">Corsi</a>
   ${isEditor() ? `<a class="chip ${view === 'editor' ? 'on' : ''}" href="#editor">Modifica corsi</a>` : ''}
   ${isAdmin() ? `<a class="chip ${view === 'utenti' ? 'on' : ''}" href="#utenti">Utenti e ruoli</a>` : ''}
   <button class="chip" id="appBtn">${isStandalone() ? 'App e notifiche' : 'Installa app'}</button>
   ${DEMO ? '' : '<button class="chip" id="outBtn">Esci</button>'}
  </nav>
  ${DEMO ? '<div class="demo">Modalità demo: Supabase non è ancora collegato, quindi niente login e i dati restano in questo browser. Inserisci URL e chiave in config.js per attivare gli account.</div>' : ''}
  </header>`;
}
function bindHeader() {
  $('revBtn').onclick = startReview;
  $('appBtn').onclick = openAppSheet;
  if ($('outBtn')) $('outBtn').onclick = () => sb.auth.signOut();
}
// ---------- vite (come su Duolingo) ----------
// Salvate nei progressi dell'account (dentro "done", chiave _vite) così valgono su tutti i dispositivi.
const MAX_VITE = 5, RICARICA_MS = 30 * 60 * 1000;
function vite() {
  let v = P.done._vite;
  if (!v || typeof v.n !== 'number') v = { n: MAX_VITE, t: Date.now() };
  if (v.n < MAX_VITE) { const k = Math.floor((Date.now() - v.t) / RICARICA_MS); if (k > 0) { v.n = Math.min(MAX_VITE, v.n + k); v.t += k * RICARICA_MS; } }
  if (v.n >= MAX_VITE) v = { n: MAX_VITE, t: Date.now() };
  P.done._vite = v; return v.n;
}
function cambiaVite(d) {
  const prima = vite(); const v = P.done._vite;
  v.n = Math.max(0, Math.min(MAX_VITE, prima + d));
  if (prima >= MAX_VITE && v.n < MAX_VITE) v.t = Date.now();
  if (v.n >= MAX_VITE) v.t = Date.now();
  return v.n;
}
function prossimaVita() {
  if (vite() >= MAX_VITE) return '';
  const ms = Math.max(0, RICARICA_MS - (Date.now() - P.done._vite.t)), m = Math.ceil(ms / 60000);
  return m <= 1 ? 'meno di un minuto' : m + ' minuti';
}
function senzaVite() {
  const box = $('lesson'); box.style.setProperty('--c', '#e5484d'); box.hidden = false; document.body.style.overflow = 'hidden';
  box.innerHTML = `<div class="stage"><div class="wrap end"><h2>Hai finito le vite</h2><p class="q" style="margin-top:12px;font-size:20px">La prossima vita arriva tra ${prossimaVita()}. Le vite si ricaricano da sole: una ogni 30 minuti, fino a ${MAX_VITE}.</p>
  <p style="margin-top:10px">Intanto puoi fare il <b>ripasso</b>: non toglie vite e, se lo finisci, te ne ridà una.</p>
  ${P.review.length ? '<button class="go" id="nvRev">Fai il ripasso</button>' : ''}<button class="go" id="nvOk" style="margin-left:8px;${P.review.length ? 'background:#888' : ''}">Torna ai corsi</button></div></div>`;
  $('nvOk').onclick = () => { box.hidden = true; document.body.style.overflow = ''; route(); };
  if ($('nvRev')) $('nvRev').onclick = startReview;
}
setInterval(() => { const c = $('vChip'); if (c && $('lesson').hidden) { const n = vite(); c.querySelector('b').textContent = n; c.title = n < MAX_VITE ? 'Prossima vita tra ' + prossimaVita() : 'Vite piene'; } }, 30000);

function streak() {
  const set = new Set(P.days); let n = 0; const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- home ----------
function renderHome() {
  // Come su Duolingo: i corsi stanno in una barra (a sinistra su schermi larghi, in alto sul telefono) e si vede un corso alla volta
  let cur = LS.get('fonendo-corso', null);
  if (!courses.find(x => x.id === cur)) cur = courses[0]?.id;
  const c = courses.find(x => x.id === cur);
  const pick = courses.map(x => {
    const nd = x.lessons.filter(l => P.done[l.id]).length;
    return `<button class="cpick ${x.id === cur ? 'on' : ''}" data-pick="${esc(x.id)}" style="--c:${esc(x.color)}" ${x.id === cur ? 'aria-current="true"' : ''}><span class="cdot"></span><span class="cname">${esc(x.name)}</span><span class="cnum">${nd}/${x.lessons.length}</span></button>`;
  }).join('');
  let main = '<p>Non ci sono ancora corsi.</p>';
  if (c) {
    const nd = c.lessons.filter(l => P.done[l.id]).length;
    const src = (c.sources || []).map(s => safeUrl(s.url) ? `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener">${esc(s.label)}</a>` : esc(s.label)).join(' · ');
    main = `<section class="course" style="--c:${esc(c.color)}"><div class="chead"><div><h2>${esc(c.name)}</h2><p>${esc(c.description)}</p></div><span class="prog">${nd} di ${c.lessons.length} lezioni</span></div><div class="path" data-c="${esc(c.id)}"></div>${src ? `<div class="src">Fonti: ${src}</div>` : ''}</section>`;
  }
  $('app').innerHTML = header() + `<div class="wrap home">${courses.length ? `<nav class="cbar" aria-label="Scegli il corso"><div class="cbar-t">I tuoi corsi</div>${pick}</nav>` : ''}<main id="courses">${main}</main></div>
  <footer class="wrap">I contenuti sono preparati a partire dalle fonti indicate in ogni corso e possono contenere errori: per dosi e procedure fai sempre riferimento alla fonte o a un veterinario.</footer>`;
  bindHeader();
  drawPaths();
  const on = document.querySelector('.cpick.on'); if (on && on.scrollIntoView && innerWidth < 900) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  document.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { LS.set('fonendo-corso', b.dataset.pick); renderHome(); });
  $('courses').onclick = e => {
    const b = e.target.closest('.node'); if (!b || b.classList.contains('locked')) return;
    const c = courses.find(x => x.id === b.dataset.c); const l = c.lessons.find(x => x.id === b.dataset.l);
    startLesson(c, l);
  };
}
function drawPaths() { document.querySelectorAll('.path').forEach(drawPath); }
function drawPath(el) {
  const c = courses.find(x => x.id === el.dataset.c); if (!c) return;
  const n = c.lessons.length, W = el.clientWidth; if (!n) { el.innerHTML = '<p style="padding:20px 24px">Nessuna lezione ancora.</p>'; return; }
  // Percorso a serpentina: più righe, ognuna da sinistra a destra e poi da destra a sinistra
  const small = W < 600, rowH = small ? 150 : 165, perRow = Math.max(2, Math.min(6, Math.floor((W - 20) / (small ? 120 : 160))));
  const rows = Math.ceil(n / perRow), colW = W / perRow;
  el.style.height = (rows * rowH + 20) + 'px';
  const pts = c.lessons.map((l, i) => { const r = Math.floor(i / perRow), k = i % perRow, col = r % 2 ? perRow - 1 - k : k; return [colW * (col + 0.5), r * rowH + (small ? 56 : 62) + (k % 2 ? 14 : 0)]; });
  const d = pts.map((p, i) => { if (!i) return `M ${p[0]} ${p[1]}`; const a = pts[i - 1]; return a[1] === p[1] || Math.abs(a[1] - p[1]) < rowH / 2 ? `C ${(a[0] + p[0]) / 2} ${a[1]}, ${(a[0] + p[0]) / 2} ${p[1]}, ${p[0]} ${p[1]}` : `C ${a[0]} ${a[1] + rowH * 0.6}, ${p[0]} ${p[1] - rowH * 0.6}, ${p[0]} ${p[1]}`; }).join(' ');
  let h = `<svg aria-hidden="true"><path d="${d}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="10" stroke-dasharray="2 18" stroke-linecap="round"/></svg>`;
  c.lessons.forEach((l, i) => {
    const done = P.done[l.id], open = i === 0 || P.done[c.lessons[i - 1].id]; const [x, y] = pts[i];
    h += `<button class="node ${done ? 'done' : open ? '' : 'locked'}" style="left:${x}px;top:${y}px" data-c="${esc(c.id)}" data-l="${esc(l.id)}" aria-label="${esc(l.name)}${open ? '' : ' (bloccata)'}">${done ? '✓' : i + 1}</button><div class="nlabel" style="left:${x}px;top:${y + (small ? 40 : 48)}px;width:${Math.min(150, colW - 10)}px">${esc(l.name)}</div>`;
  });
  el.innerHTML = h;
}
const ro = new ResizeObserver(() => { if (view === 'home') drawPaths(); }); ro.observe(document.body);

// ---------- lezione ----------
let L;
function startLesson(c, l) {
  if (vite() <= 0) return senzaVite();
  run({ color: c.color, title: l.name, steps: (l.steps || []).map((s, i) => ({ ...s, key: l.id + ':' + i })), doneKey: l.id, src: c.sources });
}
function startReview() {
  const steps = P.review.map(k => { const [lid, si] = k.split(':'); for (const c of courses) { const l = c.lessons.find(x => x.id === lid); if (l && l.steps[si]) return { ...l.steps[si], key: k, color: c.color }; } return null; }).filter(Boolean);
  P.review = P.review.filter(k => steps.some(s => s.key === k));
  if (!steps.length) { saveProgress(); route(); return; }
  run({ color: '#e07b00', title: 'Ripasso', steps: shuffle(steps), review: true });
}
function run(o) {
  L = Object.assign(o, { queue: o.steps.slice(), i: 0, hearts: (o.review || o.preview) ? MAX_VITE : vite(), right: 0, asked: 0, wrongOnce: new Set(), total: o.steps.length, wrongNow: false });
  const box = $('lesson'); box.style.setProperty('--c', o.color); box.hidden = false; document.body.style.overflow = 'hidden'; step();
}
function closeLesson() { $('lesson').hidden = true; document.body.style.overflow = ''; if (L && L.preview) { L = null; return; } const ask = L && L.askNotif; L = null; route(); if (ask) setTimeout(maybeAskNotif, 400); }
function media(s) {
  let h = '';
  const src = safeUrl(s.img && s.img.src);
  if (src) h += `<figure><img src="${esc(src)}"${s.img.fix ? ' class="fix"' : ''} alt="" loading="lazy" referrerpolicy="no-referrer"><figcaption>${safeUrl(s.img.href) ? `<a href="${esc(safeUrl(s.img.href))}" target="_blank" rel="noopener">${esc(s.img.credit || 'Fonte immagine')}</a>` : esc(s.img.credit || '')}</figcaption></figure>`;
  return h;
}
function extLink(s) { const u = safeUrl(s.link && s.link.url); return u ? `<a class="ext" href="${esc(u)}" target="_blank" rel="noopener">${esc(s.link.label || 'Apri la fonte')} ↗</a>` : ''; }
function step() {
  const box = $('lesson');
  if (!L.review && L.hearts <= 0) return endScreen(false);
  if (!L.queue.length) return endScreen(true);
  const s = L.queue[0]; let body = '', ready = false;
  if (s.color) box.style.setProperty('--c', s.color);
  if (s.t === 'learn') { body = `<p class="kind">Impara</p>${media(s)}<div class="learn"><h3>${esc(s.h)}</h3>${md(s.b)}${extLink(s)}</div>`; ready = true; }
  else if (s.t === 'mc') body = `<p class="kind">Scegli la risposta giusta</p>${media(s)}<h2 class="q">${esc(s.q)}</h2><div class="opts">${(s.o || []).map((x, i) => `<button class="opt" data-i="${i}">${esc(x)}</button>`).join('')}</div>${extLink(s)}`;
  else if (s.t === 'tf') body = `<p class="kind">Vero o falso?</p>${media(s)}<h2 class="q">${esc(s.q)}</h2><div class="opts tf"><button class="opt" data-i="1">Vero</button><button class="opt" data-i="0">Falso</button></div>`;
  else if (s.t === 'match') { const A = shuffle((s.p || []).map((p, i) => [p[0], i])), B = shuffle((s.p || []).map((p, i) => [p[1], i])); body = `<p class="kind">Abbina le coppie</p><h2 class="q">${esc(s.q)}</h2><div class="match"><div class="col">${A.map(x => `<button class="opt" data-side="l" data-i="${x[1]}">${esc(x[0])}</button>`).join('')}</div><div class="col">${B.map(x => `<button class="opt" data-side="r" data-i="${x[1]}">${esc(x[0])}</button>`).join('')}</div></div>`; }
  box.innerHTML = `<div class="wrap lbar"><button class="x" id="xBtn" aria-label="Esci">×</button><div class="pbar"><i style="width:${Math.min(100, L.i / Math.max(1, L.total) * 100)}%"></i></div><span class="hearts">${ICON.heart}<span id="hN">${L.review ? '∞' : L.hearts}</span></span></div>
  <div class="stage"><div class="wrap">${body}</div></div>
  <div class="foot" id="foot"><div class="wrap"><div class="fb" id="fb"></div><button class="go" id="goBtn" ${ready ? '' : 'disabled'}>${s.t === 'learn' ? 'Ho capito' : 'Controlla'}</button></div></div>`;
  $('xBtn').onclick = closeLesson;
  let sel = null, checked = false, mL = null, matched = 0, mErr = false;
  const opts = box.querySelectorAll('.opt');
  if (s.t === 'mc' || s.t === 'tf') opts.forEach(b => b.onclick = () => { if (checked) return; opts.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.i; $('goBtn').disabled = false; });
  if (s.t === 'match') opts.forEach(b => b.onclick = () => {
    if (checked || b.classList.contains('gone')) return;
    if (b.dataset.side === 'l') { box.querySelectorAll('[data-side=l]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); mL = b; return; }
    if (!mL) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 300); return; }
    if (mL.dataset.i === b.dataset.i) {
      [mL, b].forEach(x => { x.classList.remove('sel'); x.classList.add('good'); setTimeout(() => { x.classList.remove('good'); x.classList.add('gone'); }, 350); });
      mL = null; matched++; if (matched === s.p.length) { checked = true; grade(s, !mErr); }
    } else { mErr = true; const a = mL; [a, b].forEach(x => { x.classList.add('wrong', 'shake'); setTimeout(() => x.classList.remove('wrong', 'shake'), 450); }); a.classList.remove('sel'); mL = null; }
  });
  $('goBtn').onclick = () => {
    if (s.t === 'learn' || checked) { L.queue.shift(); if (!L.wrongNow) L.i = Math.min(L.total, L.i + 1); L.wrongNow = false; return step(); }
    const ok = s.t === 'mc' ? sel === s.a : (sel === 1) === !!s.a; checked = true;
    opts.forEach(b => { const i = +b.dataset.i; const isRight = s.t === 'mc' ? i === s.a : (i === 1) === !!s.a; if (isRight) b.classList.add('good'); else if (i === sel) b.classList.add('wrong'); });
    grade(s, ok);
  };
}
function grade(s, ok) {
  const foot = $('foot'), fb = $('fb'); L.asked++;
  const right = s.t === 'mc' ? (s.o || [])[s.a] : s.t === 'tf' ? (s.a ? 'Vero' : 'Falso') : null;
  if (ok) {
    L.right++; L.wrongNow = false; foot.className = 'foot ok';
    fb.innerHTML = `<strong>${['Esatto!', 'Perfetto!', 'Ottimo!', 'Giusto!'][L.asked % 4]}</strong>${s.why ? `<p>${esc(s.why)}</p>` : ''}`;
    if (L.review) P.review = P.review.filter(k => k !== s.key);
  } else {
    if (!L.review && !L.preview) L.hearts = cambiaVite(-1);
    L.wrongNow = true; foot.className = 'foot ko';
    fb.innerHTML = `<strong>Non proprio.</strong><p>${right != null ? 'Risposta giusta: ' + esc(right) + '. ' : s.t === 'match' ? 'Hai sbagliato qualche coppia. ' : ''}${esc(s.why || '')}</p>`;
    if (!L.preview && !P.review.includes(s.key)) P.review.push(s.key);
    if (!L.wrongOnce.has(s.key)) { L.wrongOnce.add(s.key); L.queue.push(s); }
  }
  if (!L.preview) saveProgress();
  $('goBtn').disabled = false; $('goBtn').textContent = 'Continua'; $('hN').textContent = L.review ? '∞' : L.hearts;
}
function endScreen(won) {
  const acc = L.asked ? Math.round(L.right / L.asked * 100) : 100, gain = L.preview ? 0 : won ? 10 + L.right : L.right;
  if (!L.preview) { if (won && L.review) cambiaVite(+1); P.xp += gain; if (won) { if (L.doneKey && !L.review) L.askNotif = true; if (L.doneKey) P.done[L.doneKey] = true; if (!P.days.includes(today())) P.days.push(today()); } saveProgress(); }
  $('lesson').innerHTML = `<div class="stage"><div class="wrap end"><h2>${won ? (L.review ? 'Ripasso finito!' : 'Lezione completata!') : 'Vite finite'}</h2><p class="q" style="margin-top:12px;font-size:22px">${won ? esc(L.title) : 'Rileggi le schede e riprova: gli errori sono finiti nel ripasso. Il ripasso non toglie vite e, se lo finisci, te ne ridà una. Le altre si ricaricano da sole, una ogni 30 minuti.'}</p>
  <div class="tiles"><div class="tile"><b>+${gain}</b>XP</div><div class="tile"><b>${acc}%</b>precisione</div><div class="tile"><b>${streak()}</b>${streak() === 1 ? 'giorno' : 'giorni'} di fila</div></div>
  <button class="go" id="endBtn">Continua</button>${L.src && L.src.length ? `<p class="srcl">Fonti: ${L.src.map(s => esc(s.label)).join(' · ')}</p>` : ''}</div></div>`;
  $('endBtn').onclick = closeLesson;
}
document.addEventListener('keydown', e => { if ($('lesson').hidden) return; if (e.key === 'Escape') closeLesson(); if (e.key === 'Enter') { const g = $('goBtn'); if (g && !g.disabled) { e.preventDefault(); g.click(); } } });

// ---------- editor (gestori) ----------
const TYPES = { learn: 'Scheda (spiega)', mc: 'Scelta multipla', tf: 'Vero o falso', match: 'Abbina le coppie' };
function renderEditor(msg) {
  if (!edCourse || !courses.find(c => c.id === edCourse)) edCourse = courses[0]?.id || null;
  const c = courses.find(x => x.id === edCourse);
  $('app').innerHTML = header() + `<main class="wrap"><div class="ed">
   <div class="clist">${courses.map(x => `<button class="citem ${x.id === edCourse ? 'on' : ''}" data-ec="${esc(x.id)}"><span class="dot" style="background:${esc(x.color)}"></span>${esc(x.name)}</button>`).join('')}
    <button class="citem" id="newCourse">+ Nuovo corso</button></div>
   <div id="edMain">${msg ? `<p class="msg okm">${esc(msg)}</p>` : ''}${edLesson ? lessonForm(c, edLesson) : c ? courseForm(c) : '<p>Crea il primo corso.</p>'}</div>
  </div></main>`;
  bindHeader();
  document.querySelectorAll('[data-ec]').forEach(b => b.onclick = () => { edCourse = b.dataset.ec; edLesson = null; renderEditor(); });
  $('newCourse').onclick = () => { const id = 'corso-' + Date.now().toString(36); courses.push({ id, name: 'Nuovo corso', description: '', color: '#0d64c4', position: courses.length, sources: [], lessons: [], _new: true }); edCourse = id; edLesson = null; renderEditor(); };
  if (edLesson) bindLessonForm(c); else if (c) bindCourseForm(c);
}
function courseForm(c) {
  return `<div class="box" style="--c:${esc(c.color)}"><h3>Corso</h3>
   <div class="g2"><div><label for="cName">Nome</label><input id="cName" value="${esc(c.name)}"></div>
   <div><label for="cColor">Colore</label><input id="cColor" type="color" value="${esc(c.color)}"></div></div>
   <label for="cDesc">Descrizione</label><textarea id="cDesc">${esc(c.description)}</textarea>
   <label for="cSrc">Fonti</label><textarea id="cSrc" placeholder="Nome della fonte | https://indirizzo">${esc((c.sources || []).map(s => s.label + (s.url ? ' | ' + s.url : '')).join('\n'))}</textarea>
   <p class="hint">Una fonte per riga, nel formato: nome | indirizzo</p>
   <div class="row" style="margin-top:14px"><button class="go small" id="cSave">Salva corso</button>
    <button class="go small ghost" id="cUp">Sposta su</button><button class="go small ghost" id="cDown">Sposta giù</button>
    <button class="go small danger" id="cDel">Elimina corso</button></div><div class="msg" id="cMsg"></div></div>
  <div class="box"><h3>Lezioni</h3>${c.lessons.map((l, i) => `<div class="lrow"><span>${i + 1}. ${esc(l.name)} <small style="color:var(--mute)">(${(l.steps || []).length} passi)</small></span>
   <button class="go small ghost" data-lu="${i}">↑</button><button class="go small ghost" data-ld="${i}">↓</button><button class="go small" data-le="${esc(l.id)}">Modifica</button></div>`).join('') || '<p class="hint">Nessuna lezione.</p>'}
   <div style="margin-top:12px"><button class="go small" id="lNew" ${c._new ? 'disabled title="Salva prima il corso"' : ''}>+ Nuova lezione</button></div></div>`;
}
function bindCourseForm(c) {
  const read = () => ({ id: c.id, name: $('cName').value.trim() || 'Senza nome', description: $('cDesc').value.trim(), color: $('cColor').value, position: c.position,
    sources: $('cSrc').value.split('\n').map(r => r.trim()).filter(Boolean).map(r => { const [label, url] = r.split('|').map(x => x.trim()); return { label, url: safeUrl(url) }; }) });
  const msg = (t, err) => { $('cMsg').className = 'msg ' + (err ? 'err' : 'okm'); $('cMsg').textContent = t; };
  $('cSave').onclick = async () => { try { const row = read(); await api.saveCourse(row); Object.assign(c, row); delete c._new; renderEditor('Corso salvato.'); } catch (e) { msg(traduci(e), true); } };
  const move = async d => { const i = courses.indexOf(c), j = i + d; if (j < 0 || j >= courses.length) return; [courses[i], courses[j]] = [courses[j], courses[i]]; try { for (let k = 0; k < courses.length; k++) { if (courses[k].position !== k || k === i || k === j) { courses[k].position = k; if (!courses[k]._new) await api.saveCourse(courses[k]); } } renderEditor(); } catch (e) { msg(traduci(e), true); } };
  $('cUp').onclick = () => move(-1); $('cDown').onclick = () => move(1);
  $('cDel').onclick = async () => {
    const b = $('cDel'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Sicuro? Clicca di nuovo: elimina anche tutte le lezioni'; return; }
    try { if (!c._new) await api.deleteCourse(c.id); courses = courses.filter(x => x !== c); edCourse = null; renderEditor('Corso eliminato.'); } catch (e) { msg(traduci(e), true); }
  };
  document.querySelectorAll('[data-le]').forEach(b => b.onclick = () => { edLesson = clone(c.lessons.find(l => l.id === b.dataset.le)); renderEditor(); });
  const moveL = async (i, d) => { const j = i + d; if (j < 0 || j >= c.lessons.length) return; [c.lessons[i], c.lessons[j]] = [c.lessons[j], c.lessons[i]]; try { for (let k = 0; k < c.lessons.length; k++) { c.lessons[k].position = k; } await api.saveLesson(c.lessons[i]); await api.saveLesson(c.lessons[j]); renderEditor(); } catch (e) { msg(traduci(e), true); } };
  document.querySelectorAll('[data-lu]').forEach(b => b.onclick = () => moveL(+b.dataset.lu, -1));
  document.querySelectorAll('[data-ld]').forEach(b => b.onclick = () => moveL(+b.dataset.ld, 1));
  $('lNew').onclick = () => { edLesson = { id: DEMO ? c.id + '-' + Date.now().toString(36) : uid(), course_id: c.id, name: 'Nuova lezione', position: c.lessons.length, steps: [{ t: 'learn', h: '', b: '' }], _new: true }; renderEditor(); };
}
function stepFields(s, i) {
  const v = (k, d = '') => esc(s[k] ?? d);
  const img = `<details ${s.img && s.img.src ? 'open' : ''}><summary class="hint" style="cursor:pointer">Immagine (facoltativa)</summary><div class="g2">
    <div><label>Indirizzo dell'immagine</label><input data-f="img.src" value="${esc(s.img?.src || '')}" placeholder="https://..."></div>
    <div><label>Crediti e licenza</label><input data-f="img.credit" value="${esc(s.img?.credit || '')}"></div>
    <div><label>Pagina originale</label><input data-f="img.href" value="${esc(s.img?.href || '')}" placeholder="https://..."></div>
    <div><label><input type="checkbox" data-f="img.fix" ${s.img?.fix ? 'checked' : ''}> Aumenta il contrasto (per lastre sbiadite)</label></div></div>
    <p class="hint">Usa solo immagini tue o con licenza libera (es. Wikimedia Commons, Wellcome Collection) e scrivi sempre i crediti.</p></details>
   <details ${s.link && s.link.url ? 'open' : ''}><summary class="hint" style="cursor:pointer">Link esterno (facoltativo)</summary><div class="g2">
    <div><label>Testo del link</label><input data-f="link.label" value="${esc(s.link?.label || '')}"></div>
    <div><label>Indirizzo</label><input data-f="link.url" value="${esc(s.link?.url || '')}" placeholder="https://..."></div></div></details>`;
  let f = '';
  if (s.t === 'learn') f = `<label>Titolo</label><input data-f="h" value="${v('h')}"><label>Testo</label><textarea data-f="b" rows="5">${v('b')}</textarea><p class="hint">**parola** = grassetto. Lascia una riga vuota per andare a capo con un nuovo paragrafo.</p>`;
  if (s.t === 'mc') f = `<label>Domanda</label><input data-f="q" value="${v('q')}"><label>Risposte (una per riga)</label><textarea data-f="o" rows="4">${esc((s.o || []).join('\n'))}</textarea>
   <label>Numero della risposta giusta</label><input data-f="a" type="number" min="1" value="${(s.a ?? 0) + 1}" style="width:120px"><label>Spiegazione</label><input data-f="why" value="${v('why')}">`;
  if (s.t === 'tf') f = `<label>Affermazione</label><input data-f="q" value="${v('q')}"><label>È…</label><select data-f="a"><option value="1" ${s.a ? 'selected' : ''}>Vera</option><option value="0" ${s.a ? '' : 'selected'}>Falsa</option></select><label>Spiegazione</label><input data-f="why" value="${v('why')}">`;
  if (s.t === 'match') f = `<label>Consegna</label><input data-f="q" value="${v('q')}"><label>Coppie (una per riga: sinistra | destra)</label><textarea data-f="p" rows="5">${esc((s.p || []).map(p => p[0] + ' | ' + p[1]).join('\n'))}</textarea>`;
  return `<div class="step" data-step="${i}" data-t="${s.t}"><div class="row"><strong>${i + 1}. ${TYPES[s.t]}</strong><span class="row">
   <button class="go small ghost" data-su="${i}" aria-label="Sposta su">↑</button><button class="go small ghost" data-sd="${i}" aria-label="Sposta giù">↓</button><button class="go small ghost" data-sx="${i}">Elimina</button></span></div>${f}${s.t !== 'match' ? img : ''}</div>`;
}
function lessonForm(c, l) {
  return `<div class="box" style="--c:${esc(c.color)}"><div class="row"><h3>Lezione di «${esc(c.name)}»</h3><button class="go small ghost" id="lBack">← Torna al corso</button></div>
   <label for="lName">Titolo della lezione</label><input id="lName" value="${esc(l.name)}"></div>
   <div id="steps" style="--c:${esc(c.color)}">${(l.steps || []).map(stepFields).join('')}</div>
   <div class="box"><div class="row"><select id="newType" style="width:auto">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select><button class="go small ghost" id="sAdd">+ Aggiungi passo</button></div></div>
   <div class="row" style="position:sticky;bottom:0;background:var(--bg);padding-block:12px calc(12px + env(safe-area-inset-bottom,0px));border-top:2px solid var(--line)">
    <button class="go small" id="lSave" style="--c:${esc(c.color)}">Salva lezione</button><button class="go small ghost" id="lPrev">Prova la lezione</button>
    <button class="go small danger" id="lDel">Elimina lezione</button><span class="msg" id="lMsg" style="margin:0"></span></div>`;
}
function readSteps() {
  return [...document.querySelectorAll('#steps .step')].map(el => {
    const t = el.dataset.t, s = { t }, g = k => el.querySelector(`[data-f="${k}"]`)?.value ?? '';
    if (t === 'learn') { s.h = g('h').trim(); s.b = g('b').trim(); }
    if (t === 'mc') { s.q = g('q').trim(); s.o = g('o').split('\n').map(x => x.trim()).filter(Boolean); s.a = Math.max(0, Math.min(s.o.length - 1, (parseInt(g('a'), 10) || 1) - 1)); s.why = g('why').trim(); }
    if (t === 'tf') { s.q = g('q').trim(); s.a = g('a') === '1'; s.why = g('why').trim(); }
    if (t === 'match') { s.q = g('q').trim(); s.p = g('p').split('\n').map(r => r.split('|').map(x => x.trim())).filter(r => r.length >= 2 && r[0] && r[1]).map(r => [r[0], r[1]]); }
    if (t !== 'match') {
      const src = safeUrl(g('img.src')); if (src) { s.img = { src, credit: g('img.credit').trim(), href: safeUrl(g('img.href')) }; if (el.querySelector('[data-f="img.fix"]')?.checked) s.img.fix = true; }
      const lu = safeUrl(g('link.url')); if (lu) s.link = { label: g('link.label').trim(), url: lu };
    }
    return s;
  });
}
function checkSteps(steps) {
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i], n = i + 1;
    if (s.t === 'learn' && !s.b) return `Il passo ${n} non ha testo.`;
    if (s.t !== 'learn' && !s.q) return `Il passo ${n} non ha la domanda.`;
    if (s.t === 'mc' && s.o.length < 2) return `Il passo ${n} deve avere almeno due risposte.`;
    if (s.t === 'match' && s.p.length < 2) return `Il passo ${n} deve avere almeno due coppie scritte come "sinistra | destra".`;
  }
  return steps.length ? '' : 'La lezione è vuota.';
}
function bindLessonForm(c) {
  const msg = (t, err) => { $('lMsg').className = 'msg ' + (err ? 'err' : 'okm'); $('lMsg').textContent = t; };
  const sync = () => { edLesson.name = $('lName').value; edLesson.steps = readSteps(); };
  $('lBack').onclick = () => { edLesson = null; renderEditor(); };
  $('sAdd').onclick = () => { sync(); const t = $('newType').value; edLesson.steps.push(t === 'learn' ? { t, h: '', b: '' } : t === 'mc' ? { t, q: '', o: ['', ''], a: 0, why: '' } : t === 'tf' ? { t, q: '', a: true, why: '' } : { t, q: 'Abbina le coppie', p: [] }); renderEditor(); setTimeout(() => document.querySelector('#steps .step:last-child')?.scrollIntoView({ behavior: 'smooth' }), 50); };
  document.querySelectorAll('[data-sx]').forEach(b => b.onclick = () => { sync(); edLesson.steps.splice(+b.dataset.sx, 1); renderEditor(); });
  const mv = (i, d) => { sync(); const j = i + d; if (j < 0 || j >= edLesson.steps.length) return; [edLesson.steps[i], edLesson.steps[j]] = [edLesson.steps[j], edLesson.steps[i]]; renderEditor(); };
  document.querySelectorAll('[data-su]').forEach(b => b.onclick = () => mv(+b.dataset.su, -1));
  document.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => mv(+b.dataset.sd, 1));
  $('lPrev').onclick = () => { sync(); const e = checkSteps(edLesson.steps); if (e) return msg(e, true); run({ color: c.color, title: edLesson.name, steps: edLesson.steps.map((s, i) => ({ ...s, key: 'prev:' + i })), preview: true }); };
  $('lSave').onclick = async () => {
    sync(); const e = checkSteps(edLesson.steps); if (e) return msg(e, true);
    const row = { id: edLesson.id, course_id: c.id, name: edLesson.name.trim() || 'Senza titolo', position: edLesson.position, steps: edLesson.steps };
    try { const saved = await api.saveLesson(row); const i = c.lessons.findIndex(x => x.id === row.id); if (i >= 0) c.lessons[i] = saved || row; else c.lessons.push(saved || row); edLesson = null; renderEditor('Lezione salvata.'); }
    catch (err) { msg(traduci(err), true); }
  };
  $('lDel').onclick = async () => {
    const b = $('lDel'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Sicuro? Clicca di nuovo'; return; }
    try { if (!edLesson._new) await api.deleteLesson(edLesson); c.lessons = c.lessons.filter(x => x.id !== edLesson.id); edLesson = null; renderEditor('Lezione eliminata.'); } catch (err) { msg(traduci(err), true); }
  };
}

// ---------- utenti (solo admin) ----------
async function renderUsers(note) {
  $('app').innerHTML = header() + `<main class="wrap narrow" style="padding-bottom:60px"><h2 style="font-size:30px;margin-top:20px">Utenti e ruoli</h2>
   <p class="sub">I <b>gestori</b> possono modificare corsi e lezioni. Gli <b>admin</b> possono anche cambiare i ruoli. Tutti gli altri sono studenti.</p>
   <div class="msg ${note && note.err ? 'err' : 'okm'}">${note ? esc(note.t) : ''}</div><div class="scroll" id="uTable"><p>Caricamento…</p></div></main>`;
  bindHeader();
  try {
    const list = await api.listProfiles();
    $('uTable').innerHTML = `<table><thead><tr><th>Nome</th><th>Email</th><th>Chi è</th><th>Ruolo</th></tr></thead><tbody>${list.map(p => `<tr><td>${esc(p.display_name || '')}</td><td style="overflow-wrap:anywhere">${esc(p.email || '')}</td><td>${esc((LIVELLI.find(x => x[0] === p.livello) || ['', '—'])[1])}</td><td>
      <select data-u="${esc(p.id)}" ${p.id === user.id ? 'disabled title="Non puoi cambiare il tuo ruolo"' : ''}>${['studente', 'gestore', 'admin'].map(r => `<option ${p.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table>`;
    document.querySelectorAll('[data-u]').forEach(s => s.onchange = async () => { try { await api.setRole(s.dataset.u, s.value); renderUsers({ t: 'Ruolo aggiornato.' }); } catch (e) { renderUsers({ t: traduci(e), err: true }); } });
  } catch (e) { $('uTable').innerHTML = `<p class="msg err">${esc(traduci(e))}</p>`; }
}

// ---------- domanda di benvenuto ----------
const LIVELLI = [['curioso','Sono curioso, mi piacciono gli animali'],['superiori','Studio alle superiori'],['universita','Studio veterinaria all\'università'],['asv','Sono ASV o tecnico veterinario'],['veterinario','Sono veterinario'],['altro','Altro']];
function needsWelcome() { return DEMO ? !LS.get('fonendo-demo-livello', null) : !(profile && profile.livello); }
function openWelcome(then) {
  const d = document.createElement('div'); d.id = 'welcomeSheet'; d.className = 'sheet';
  d.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-labelledby="wTitle">
    <img class="appicon" src="icons/icon-192.png" alt="">
    <h2 id="wTitle">Benvenuto su Fonendo!</h2>
    <p>Per iniziare, dicci chi sei. Ci aiuta a capire per chi preparare le prossime lezioni.</p>
    <div class="opts" style="margin-top:16px">${LIVELLI.map(([k, t]) => `<button class="opt" data-l="${k}">${esc(t)}</button>`).join('')}</div>
    <div class="msg" id="wMsg"></div></div>`;
  document.body.appendChild(d);
  d.querySelectorAll('[data-l]').forEach(b => b.onclick = async () => {
    d.querySelectorAll('[data-l]').forEach(x => x.disabled = true);
    try {
      if (DEMO) LS.set('fonendo-demo-livello', b.dataset.l);
      else { const r = await sb.rpc('set_my_level', { l: b.dataset.l }); if (r.error) throw r.error; profile.livello = b.dataset.l; }
      d.remove(); if (then) then();
    } catch (e) { $('wMsg').className = 'msg err'; $('wMsg').textContent = traduci(e); d.querySelectorAll('[data-l]').forEach(x => x.disabled = false); }
  });
}

// ---------- installa app e notifiche ----------
let deferredPrompt = null;
const UA = navigator.userAgent;
const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/.test(UA);
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; if ($('appSheet')) renderAppSheet(); });
window.addEventListener('appinstalled', () => { deferredPrompt = null; if ($('appSheet')) renderAppSheet(); });
const SHARE_ICON = '<svg class="ios-share" viewBox="0 0 24 24" aria-label="Condividi"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function notifState() {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) return 'unsupported';
  return Notification.permission; // default | granted | denied
}
function installPart() {
  if (isStandalone()) return '<p><b>Fonendo è già installato su questo dispositivo.</b></p>';
  if (deferredPrompt) return `<p>Mettila nella schermata Home e aprila come un'app, a schermo intero.</p><button class="go" id="installBtn">Installa Fonendo</button>`;
  if (IS_IOS) return `<p>Su iPhone e iPad si installa da <b>Safari</b>:</p><ol>
    <li>Apri questo sito con <b>Safari</b>.</li>
    <li>Tocca <b>Condividi</b> ${SHARE_ICON} nella barra in basso (su iPad è in alto).</li>
    <li>Scorri e tocca <b>Aggiungi alla schermata Home</b>.</li>
    <li>Tocca <b>Aggiungi</b> in alto a destra.</li></ol>`;
  if (IS_ANDROID) return `<p>Su Android, con Chrome:</p><ol>
    <li>Tocca il menu <b>⋮</b> in alto a destra.</li>
    <li>Tocca <b>Installa app</b> oppure <b>Aggiungi a schermata Home</b>.</li>
    <li>Conferma con <b>Installa</b>.</li></ol><p class="note">Se il tasto Installa non compare, aspetta qualche secondo sulla pagina oppure usa il menu ⋮.</p>`;
  return `<p>Su computer, in Chrome o Edge clicca l'icona di installazione nella barra degli indirizzi, a destra.</p><p>Sul telefono apri <b>${esc(location.origin + location.pathname)}</b> e segui le istruzioni che compaiono.</p>`;
}
// Promemoria gentili: al massimo uno al giorno, solo se quel giorno non hai studiato (li manda la funzione Supabase "promemoria")
let NS = null; // impostazioni promemoria dell'utente
const b64u8 = b => { const p = '='.repeat((4 - b.length % 4) % 4), r = atob((b + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
const myTz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Rome'; } catch (e) { return 'Europe/Rome'; } };
async function loadNotif() {
  if (DEMO || !user) return null;
  const r = await sb.from('notif_settings').select('*').eq('user_id', user.id).maybeSingle();
  NS = r.data || null; return NS;
}
async function saveNotif(patch) {
  const row = { user_id: user.id, enabled: true, ora: '18:30', tz: myTz(), ...(NS || {}), ...patch, updated_at: new Date().toISOString() };
  delete row.ultimo_invio; delete row.created_at;
  const r = await sb.from('notif_settings').upsert(row).select().single();
  if (r.error) throw r.error; NS = r.data; return NS;
}
async function subscribePush() {
  const k = await sb.rpc('get_vapid_public_key'); if (k.error || !k.data) throw new Error('I promemoria non sono ancora pronti sul server. Riprova tra qualche minuto.');
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (sub) { const cur = sub.options && sub.options.applicationServerKey; if (cur && btoa(String.fromCharCode(...new Uint8Array(cur))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') !== k.data) { await sub.unsubscribe(); sub = null; } }
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u8(k.data) });
  const j = sub.toJSON();
  const r = await sb.rpc('save_push_subscription', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth });
  if (r.error) throw r.error;
}
async function attivaPromemoria() {
  const res = await Notification.requestPermission().catch(() => 'default');
  if (res !== 'granted') return false;
  await subscribePush();
  await saveNotif({ enabled: true, tz: myTz() });
  return true;
}
// All'avvio: se i promemoria sono attivi, ricollega in silenzio questo dispositivo (nuovo telefono, chiavi cambiate)
async function syncPush() {
  try { if (DEMO || !user || notifState() !== 'granted') return; await loadNotif(); if (NS && NS.enabled) await subscribePush(); } catch (e) {}
}
function notifPart() {
  const st = notifState();
  if (DEMO) return '<p>In modalità demo i promemoria non sono disponibili.</p>';
  if (st === 'denied') return '<p>Le notifiche sono bloccate. Per riattivarle apri le impostazioni del browser (o del telefono) per questo sito e consenti le notifiche.</p>';
  if (st === 'unsupported') return IS_IOS && !isStandalone()
    ? '<p>Su iPhone le notifiche funzionano solo dall\'app installata (iOS 16.4 o più recente). Installala, aprila dall\'icona nella Home e attivale da lì, con il pulsante <b>App e notifiche</b>.</p>'
    : '<p>Questo browser non supporta le notifiche.</p>';
  const spiega = '<p class="note">Al massimo uno al giorno, all\'ora che scegli, e solo se quel giorno non hai ancora studiato. Se non apri Fonendo per un po\', arrivano sempre più di rado e dopo un mese si fermano.</p>';
  if (st !== 'granted' || !NS) return '<p>Un promemoria gentile per non perdere il ritmo.</p>' + spiega + '<button class="go ghost" id="notifBtn">Attiva i promemoria</button>';
  const oggi = today(), inPausa = NS.pausa_fino && NS.pausa_fino >= oggi;
  return `<label class="row" style="gap:10px;align-items:center;margin:6px 0"><input type="checkbox" id="nOn" ${NS.enabled ? 'checked' : ''} style="width:22px;height:22px"> <b>Promemoria giornaliero</b></label>
    <div class="row" style="gap:10px;align-items:center;margin:8px 0"><label for="nOra" style="margin:0">Ora</label><input type="time" id="nOra" min="08:00" max="21:00" step="900" value="${esc(String(NS.ora).slice(0, 5))}" style="width:auto" ${NS.enabled ? '' : 'disabled'}></div>
    ${inPausa ? `<p>In pausa fino al ${esc(NS.pausa_fino.split('-').reverse().join('/'))}.</p>` : ''}
    <div class="row" style="gap:8px;flex-wrap:wrap">${inPausa ? '<button class="go small ghost" id="nPausaOff">Togli la pausa</button>' : '<button class="go small ghost" id="nPausa" ' + (NS.enabled ? '' : 'disabled') + '>Pausa di 7 giorni</button>'}<button class="go small ghost" id="nTest" ${NS.enabled ? '' : 'disabled'}>Manda una prova</button></div>` + spiega;
}
function bindNotif() {
  const msg = (t, ok) => { const m = $('appMsg'); if (m) { m.className = 'msg ' + (ok ? 'okm' : 'err'); m.textContent = t; } };
  const salva = async (patch, testo) => { try { await saveNotif(patch); renderAppSheet(); if (testo) msg(testo, true); } catch (e) { msg(traduci(e), false); } };
  if ($('notifBtn')) $('notifBtn').onclick = async () => {
    $('notifBtn').disabled = true;
    try { if (await attivaPromemoria()) { renderAppSheet(); msg('Promemoria attivati. Puoi cambiare l\'ora qui sotto.', true); } else renderAppSheet(); }
    catch (e) { renderAppSheet(); msg(e.message || traduci(e), false); }
  };
  if ($('nOn')) $('nOn').onchange = async e => {
    if (e.target.checked) { try { await subscribePush(); } catch (err) { msg(err.message || traduci(err), false); e.target.checked = false; return; } }
    salva({ enabled: e.target.checked }, e.target.checked ? 'Promemoria attivati.' : 'Promemoria spenti.');
  };
  if ($('nOra')) $('nOra').onchange = e => { let v = e.target.value || '18:30'; if (v < '08:00') v = '08:00'; if (v > '21:00') v = '21:00'; salva({ ora: v, tz: myTz() }, 'Ora salvata: ' + v + '.'); };
  if ($('nPausa')) $('nPausa').onclick = () => { const d = new Date(); d.setDate(d.getDate() + 7); salva({ pausa_fino: dayKey(d) }, 'Promemoria in pausa per 7 giorni.'); };
  if ($('nPausaOff')) $('nPausaOff').onclick = () => salva({ pausa_fino: null }, 'Pausa tolta.');
  if ($('nTest')) $('nTest').onclick = async () => {
    $('nTest').disabled = true;
    try { await subscribePush(); const r = await sb.functions.invoke('promemoria', { body: { test: true } }); if (r.error) throw r.error; msg(r.data && r.data.inviate ? 'Notifica di prova inviata: dovrebbe arrivare tra pochi secondi.' : 'Nessun dispositivo trovato: riattiva i promemoria.', !!(r.data && r.data.inviate)); }
    catch (e) { msg('Non sono riuscito a mandare la prova. Riprova tra poco.', false); }
    $('nTest').disabled = false;
  };
}
// Dopo la prima lezione completata: una sola volta, una domanda gentile
function maybeAskNotif() {
  if (DEMO || !user || LS.get('fonendo-notif-asked', false) || notifState() !== 'default' || $('appSheet') || $('notifAsk')) return;
  LS.set('fonendo-notif-asked', true);
  const d = document.createElement('div'); d.id = 'notifAsk'; d.className = 'sheet';
  d.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-labelledby="naT"><img class="appicon" src="icons/icon-192.png" alt="">
    <h2 id="naT">Vuoi un promemoria?</h2><p>Al massimo uno al giorno, alle 18:30, e solo se quel giorno non hai ancora studiato. Puoi cambiare l'ora o spegnerlo quando vuoi da <b>App e notifiche</b>.</p>
    <div class="msg" id="naMsg"></div><div class="row" style="margin-top:18px;justify-content:flex-end;gap:8px"><button class="go ghost" id="naNo">No, grazie</button><button class="go" id="naSi">Sì, attiva</button></div></div>`;
  document.body.appendChild(d);
  $('naNo').onclick = () => d.remove();
  $('naSi').onclick = async () => { $('naSi').disabled = true; try { await attivaPromemoria(); d.remove(); } catch (e) { $('naMsg').className = 'msg err'; $('naMsg').textContent = e.message || traduci(e); $('naSi').disabled = false; } };
}
function renderAppSheet() {
  const box = $('appSheet'); if (!box) return;
  box.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-labelledby="appTitle">
    <img class="appicon" src="icons/icon-192.png" alt="">
    <h2 id="appTitle">${isStandalone() ? 'App e notifiche' : 'Installa Fonendo'}</h2>
    ${installPart()}
    <h3>Notifiche</h3>${notifPart()}
    <div class="msg" id="appMsg"></div>
    <div class="row" style="margin-top:18px;justify-content:flex-end"><button class="go" id="appDone">Fatto</button></div></div>`;
  $('appDone').onclick = closeAppSheet;
  if ($('installBtn')) $('installBtn').onclick = async () => {
    const p = deferredPrompt; if (!p) return; deferredPrompt = null;
    p.prompt(); const r = await p.userChoice.catch(() => null);
    if (r && r.outcome === 'accepted') { $('appMsg').className = 'msg okm'; $('appMsg').textContent = 'Fonendo è stato installato: lo trovi nella schermata Home.'; }
    renderAppSheetKeepMsg();
  };
  bindNotif();
}
function renderAppSheetKeepMsg() { const m = $('appMsg') ? $('appMsg').outerHTML : ''; renderAppSheet(); if (m && $('appMsg')) $('appMsg').outerHTML = m; }
function openAppSheet() {
  if ($('appSheet')) return;
  const d = document.createElement('div'); d.id = 'appSheet'; d.className = 'sheet';
  d.addEventListener('click', e => { if (e.target === d) closeAppSheet(); });
  document.body.appendChild(d); renderAppSheet(); $('appDone').focus();
  loadNotif().then(() => { if ($('appSheet')) renderAppSheetKeepMsg(); }).catch(() => {});
}
function closeAppSheet() { LS.set('fonendo-app-sheet-seen', true); const d = $('appSheet'); if (d) d.remove(); }
function maybeShowAppSheet() {
  if (LS.get('fonendo-app-sheet-seen', false)) return;
  if (isStandalone() && notifState() !== 'default') return;
  setTimeout(openAppSheet, 600);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('appSheet')) closeAppSheet(); });

boot();
})();
