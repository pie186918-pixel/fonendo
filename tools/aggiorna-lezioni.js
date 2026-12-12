// Uso: node tools/aggiorna-lezioni.js MODIFICHE.js OUT.sql
// MODIFICHE.js definisce window.EDITS = [{course, lesson, step, set:{...}}]; aggiorna content.js e seed.sql
// e scrive un SQL che riscrive i passi solo delle lezioni toccate (stesso nome, stessa posizione).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
require(path.join(root, 'privato', 'content.js'));
require(path.resolve(process.argv[2]));
const courses = window.SEED_COURSES, q = s => "'" + String(s).replace(/'/g, "''") + "'";
const touched = new Map();
for (const e of window.EDITS) {
  const c = courses.find(x => x.id === e.course); const l = c && c.lessons.find(x => x.name === e.lesson);
  if (!l || !l.steps[e.step]) { console.error('Non trovato:', e.course, e.lesson, e.step); process.exit(1); }
  Object.assign(l.steps[e.step], e.set);
  if (e.fix && l.steps[e.step].img) l.steps[e.step].img.fix = true;
  for (const k of Object.keys(e.set)) if (e.set[k] === undefined) delete l.steps[e.step][k];
  touched.set(e.course + '\u0000' + e.lesson, [c.id, l]);
}
let sql = '-- Aggiorna solo le lezioni modificate. Rieseguibile.\nbegin;\n';
for (const [cid, l] of touched.values()) sql += `update public.lessons set steps=${q(JSON.stringify(l.steps))}::jsonb where course_id=${q(cid)} and name=${q(l.name)};\n`;
sql += 'commit;\n';
const head = fs.readFileSync(path.join(root, 'privato', 'content.js'), 'utf8').split('window.SEED_COURSES')[0];
fs.writeFileSync(path.join(root, 'privato', 'content.js'), head + 'window.SEED_COURSES = ' + JSON.stringify(courses, null, 1) + ';\n');
// rigenera seed.sql riusando lo script esistente con un blocco vuoto
fs.writeFileSync(path.resolve(process.argv[3]), sql);
console.log('OK, lezioni aggiornate:', [...touched.values()].map(x => x[1].name).join(', '));
