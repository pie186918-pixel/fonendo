// Uso: node tools/aggiungi-lezioni.js extra/blocco3-anestesia.js supabase/lezioni-anestesia-2.sql
// 1) controlla le lezioni nuove, 2) le aggiunge in fondo ai corsi in content.js,
// 3) rigenera supabase/seed.sql, 4) scrive un file SQL che aggiunge solo le lezioni nuove (rieseguibile senza doppioni).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const [extraFile, outSql] = process.argv.slice(2);
if (!extraFile || !outSql) { console.error('Uso: node tools/aggiungi-lezioni.js EXTRA.js OUT.sql'); process.exit(1); }

global.window = {};
require(path.join(root, 'privato', 'content.js'));
const courses = window.SEED_COURSES;
require(path.resolve(extraFile));
const extra = window.SEED_EXTRA;

const q = s => "'" + String(s).replace(/'/g, "''") + "'";
let errors = [];
function check(cid, l) {
  const where = `${cid} / ${l.name}`;
  if (!l.name || !Array.isArray(l.steps) || l.steps.length < 4) errors.push(where + ': troppo pochi passi');
  l.steps.forEach((s, i) => {
    const w = `${where} passo ${i + 1}`;
    if (s.t === 'learn') { if (!s.h || !s.b) errors.push(w + ': learn senza titolo o testo'); }
    else if (s.t === 'mc') {
      if (!s.q || !Array.isArray(s.o) || s.o.length < 2) errors.push(w + ': mc senza opzioni');
      else if (!(s.a >= 0 && s.a < s.o.length)) errors.push(w + ': risposta giusta fuori range');
      else if (new Set(s.o).size !== s.o.length) errors.push(w + ': opzioni ripetute');
      if (!s.why) errors.push(w + ': manca la spiegazione');
    } else if (s.t === 'tf') {
      if (!s.q || typeof s.a !== 'boolean' || !s.why) errors.push(w + ': tf incompleto');
    } else if (s.t === 'match') {
      if (!s.q || !Array.isArray(s.p) || s.p.length < 3) errors.push(w + ': match con meno di 3 coppie');
      else {
        if (new Set(s.p.map(x => x[0])).size !== s.p.length) errors.push(w + ': sinistra ripetuta');
        if (new Set(s.p.map(x => x[1])).size !== s.p.length) errors.push(w + ': destra ripetuta');
      }
    } else errors.push(w + ': tipo sconosciuto ' + s.t);
  });
}

let sql = '-- Nuove lezioni: si aggiungono in fondo ai corsi SENZA toccare quelle esistenti. Rieseguirlo non crea doppioni.\nbegin;\n';
let added = 0;
for (const [cid, ex] of Object.entries(extra)) {
  const c = courses.find(x => x.id === cid);
  if (!c) { errors.push('Corso inesistente: ' + cid); continue; }
  const names = new Set(c.lessons.map(l => l.name.toLowerCase()));
  for (const l of ex.lessons) {
    check(cid, l);
    if (names.has(l.name.toLowerCase())) errors.push(`${cid}: titolo già presente "${l.name}"`);
    names.add(l.name.toLowerCase());
  }
  if (ex.sources) for (const s of ex.sources) if (!c.sources.find(x => x.url === s.url)) c.sources.push(s);
  sql += `update public.courses set sources=${q(JSON.stringify(c.sources))}::jsonb where id=${q(cid)};\n`;
  for (const l of ex.lessons) {
    c.lessons.push({ name: l.name, steps: l.steps });
    sql += `insert into public.lessons (course_id,name,position,steps) select ${q(cid)},${q(l.name)},(select coalesce(max(position),-1)+1 from public.lessons where course_id=${q(cid)}),${q(JSON.stringify(l.steps))}::jsonb where not exists (select 1 from public.lessons where course_id=${q(cid)} and name=${q(l.name)});\n`;
    added++;
  }
}
sql += 'commit;\n';
if (errors.length) { console.error('ERRORI:\n' + errors.join('\n')); process.exit(1); }

// content.js
const head = fs.readFileSync(path.join(root, 'privato', 'content.js'), 'utf8').split('window.SEED_COURSES')[0];
fs.writeFileSync(path.join(root, 'privato', 'content.js'), head + 'window.SEED_COURSES = ' + JSON.stringify(courses, null, 1) + ';\n');

// seed.sql
const seedHead = fs.readFileSync(path.join(root, 'privato', 'seed.sql'), 'utf8').split('begin;')[0];
let seed = seedHead + 'begin;\n';
courses.forEach((c, ci) => {
  seed += `delete from public.lessons where course_id=${q(c.id)};\n`;
  seed += `insert into public.courses (id,name,description,color,position,sources) values (${q(c.id)},${q(c.name)},${q(c.description)},${q(c.color)},${ci},${q(JSON.stringify(c.sources))}::jsonb)\n  on conflict (id) do update set name=excluded.name,description=excluded.description,color=excluded.color,position=excluded.position,sources=excluded.sources,updated_at=now();\n`;
  c.lessons.forEach((l, li) => { seed += `insert into public.lessons (course_id,name,position,steps) values (${q(c.id)},${q(l.name)},${li},${q(JSON.stringify(l.steps))}::jsonb);\n`; });
  seed += '\n';
});
seed += 'commit;\n';
fs.writeFileSync(path.join(root, 'privato', 'seed.sql'), seed);
fs.writeFileSync(path.resolve(outSql), sql);
console.log(`OK: ${added} lezioni aggiunte. Totale: ` + courses.map(c => `${c.id}=${c.lessons.length}`).join(', '));
