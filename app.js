const $ = id => document.getElementById(id);
const KEY = 'sunshine-gym-visits';
// Exercise name, movement shown by the figure, and whether it is measured in minutes.
const EXERCISES = [
  ['Push-ups', 'pushup'], ['Squats', 'squat'], ['Bench press', 'bench'], ['Deadlift', 'deadlift'], ['Barbell', 'deadlift'], ['Dumbbell', 'curl'],
  ['Kettlebell', 'swing'], ['Medicine ball', 'swing'], ['Resistance band', 'curl'], ['Pull-up bar', 'pullup'], ['Cable machine', 'row'],
  ['Smith machine', 'squat'], ['Power rack', 'squat'], ['Squat rack', 'squat'], ['Leg press', 'push'], ['Leg curl machine', 'legs'],
  ['Leg extension machine', 'legs'], ['Stability ball', 'crunch'], ['Foam roller', 'roll', 1], ['Battle ropes', 'swing', 1], ['Jump rope', 'jump', 1],
  ['Treadmill', 'run', 1], ['Elliptical trainer', 'stride', 1], ['Indoor rower', 'row', 1], ['Exercise bike', 'bike', 1], ['Spin bike', 'bike', 1], ['Other cardio', 'run', 1],
];
const info = name => EXERCISES.find(e => e[0] === name);

let visits = [], step = 0, exercises = [], storageWorks = true;
try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) visits = v.filter(x => x && typeof x.date === 'string' && Array.isArray(x.exercises)); } catch { /* start with an empty list */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(visits)); return true; } catch { return false; } };

const day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = s => new Date(s + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const length = v => { const [a, b] = [v.in, v.out].map(t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }); const n = b - a; return n >= 60 ? `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ''}` : `${n} min`; };
const describe = e => e.minutes ? `${e.name}, ${e.minutes} min` : `${e.name}, ${e.sets} × ${e.reps}`;
const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const make = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };

const hero = new Figure($('heroFig'), 'squat'), stage = new Figure($('logFig'), 'curl');
EXERCISES.forEach(([n]) => $('exercise').append(new Option(n, n)));

function fail(message, ...ids) {
  $('error').textContent = message;
  document.querySelectorAll('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid'));
  ids.forEach(i => $(i).setAttribute('aria-invalid', 'true'));
  if (ids.length) $(ids[0]).focus();
  return !message;
}
function show(n) {
  step = n; fail('');
  document.querySelectorAll('[data-step]').forEach(e => { e.hidden = +e.dataset.step !== n; });
  [...$('steps').children].forEach((li, i) => { li.classList.toggle('on', i <= n); i === n ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
  $('sun').style.setProperty('--up', n);
  $('moves').hidden = n === 4; $('back').hidden = n === 0;
  $('next').textContent = n === 3 ? 'Save visit' : 'Next';
  if (n === 2) pick(); else { stage.set(['curl', 'jump', 'curl', 'squat', 'pullup'][n]); $('stageText').textContent = ['Warming up', 'Checking the clock', '', 'Almost there', 'Good work today'][n]; }
  if (n === 3) summary();
}
function pick() {
  const [name, move, timed] = info($('exercise').value);
  $('setsReps').hidden = !!timed; $('mins').hidden = !timed; stage.set(move); $('stageText').textContent = name;
}
const whole = (id, max) => { const v = $(id).value.trim(), n = Number(v); return v && Number.isInteger(n) && n >= 1 && n <= max ? n : null; };
function addExercise() {
  const [name, , timed] = info($('exercise').value);
  if (timed) { const minutes = whole('minutes', 600); if (!minutes) return fail('Enter the minutes as a whole number from 1 to 600.', 'minutes'); exercises.push({ name, minutes }); }
  else {
    const sets = whole('sets', 50), reps = whole('reps', 500);
    if (!sets) return fail('Enter the sets as a whole number from 1 to 50.', 'sets');
    if (!reps) return fail('Enter the reps as a whole number from 1 to 500.', 'reps');
    exercises.push({ name, sets, reps });
  }
  ['sets', 'reps', 'minutes'].forEach(i => { $(i).value = ''; }); listAdded(); return fail('');
}
function listAdded() {
  $('added').replaceChildren(...exercises.map((e, i) => {
    const li = make('li', describe(e)), b = make('button', 'Remove', 'del'); b.type = 'button'; b.setAttribute('aria-label', `Remove ${e.name}`);
    b.onclick = () => { exercises.splice(i, 1); listAdded(); }; li.append(b); return li;
  }));
}
const current = () => ({ name: $('name').value.trim(), roll: $('roll').value.trim(), date: $('date').value, in: $('in').value, out: $('out').value, exercises: [...exercises] });
function summary() {
  const v = current(), rows = [['Name', v.name], ['Roll number', v.roll], ['Visit', `${nice(v.date)}, ${v.in} to ${v.out} (${length(v)})`], ['Training', v.exercises.map(describe).join('; ')]];
  $('summary').replaceChildren(...rows.flatMap(([a, b]) => [make('dt', a), make('dd', b)]));
}
const checks = [
  () => !$('name').value.trim() ? fail('Enter your name.', 'name') : !$('roll').value.trim() ? fail('Enter your roll number.', 'roll') : true,
  () => {
    const d = $('date').value, a = $('in').value, b = $('out').value;
    if (!d) return fail('Choose the date of your visit.', 'date');
    if (d > day(new Date())) return fail('The date is in the future. Choose today or an earlier day.', 'date');
    if (!a) return fail('Enter the time you arrived.', 'in'); if (!b) return fail('Enter the time you left.', 'out');
    return b <= a ? fail('Time out must be later than time in.', 'out') : true;
  },
  () => {
    // A filled-in exercise counts even when "Add exercise" was not pressed.
    if (['sets', 'reps', 'minutes'].some(i => $(i).offsetParent && $(i).value)) { if (!addExercise()) return false; }
    return exercises.length ? true : fail('Add at least one exercise.');
  },
];
$('form').addEventListener('submit', e => {
  e.preventDefault(); if (step > 3) return;
  if (step < 3) { if (checks[step]()) { show(step + 1); document.querySelector(`[data-step="${step}"] input, [data-step="${step}"] select`)?.focus(); } return; }
  visits.push({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), ...current() }); storageWorks = save(); render(); show(4);
  const n = visits.length; $('doneTitle').textContent = storageWorks ? 'Visit saved' : 'Visit noted';
  $('doneText').textContent = storageWorks ? `That makes ${count(n, 'visit')} in this browser.` : 'This browser does not allow saving, so the visit will disappear when you close the page.'; $('doneTitle').focus();
});
$('back').onclick = () => show(step - 1);
$('add').onclick = addExercise; $('exercise').onchange = pick;
$('again').onclick = () => { exercises = []; listAdded(); ['in', 'out', 'sets', 'reps', 'minutes'].forEach(i => { $(i).value = ''; }); $('date').value = day(new Date()); show(1); };

const monday = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
function render() {
  const sorted = [...visits].sort((a, b) => (b.date + b.in).localeCompare(a.date + a.in)), now = monday(new Date());
  const weeks = Array.from({ length: 12 }, (_, i) => { const s = new Date(now); s.setDate(s.getDate() - 7 * (11 - i)); const e = new Date(s); e.setDate(e.getDate() + 7); return { s, n: new Set(visits.filter(v => v.date >= day(s) && v.date < day(e)).map(v => v.date)).size }; });
  $('weeks').replaceChildren(...weeks.map((w, i) => { const c = make('i'); for (let k = 0; k < w.n; k++) { const b = make('b'); b.style.setProperty('--d', i + k); c.append(b); } return c; }));
  $('weeks').setAttribute('aria-label', 'Days trained in each of the last 12 weeks: ' + weeks.map(w => w.n).join(', '));
  $('weekStart').textContent = weeks[0].s.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  $('totals').textContent = visits.length ? `${count(visits.length, 'visit')} so far, ${count(weeks[11].n, 'day')} this week. Each sun is a day you trained.` : 'Nothing here yet. Log a visit and a sun appears for each day you train.';
  $('csv').hidden = !visits.length;
  $('list').replaceChildren(...sorted.map(v => {
    const li = make('li'), text = make('div'), b = make('button', 'Delete', 'del'); b.type = 'button'; b.setAttribute('aria-label', `Delete the visit on ${nice(v.date)}`);
    text.append(make('strong', `${nice(v.date)}, ${length(v)}`), make('span', `${v.name} (${v.roll}): ${v.exercises.map(describe).join('; ')}`));
    b.onclick = () => { if (confirm(`Delete the visit on ${nice(v.date)}?`)) { visits = visits.filter(x => x !== v); save(); render(); } };
    li.append(text, b); return li;
  }));
}
$('csv').onclick = () => {
  // A leading quote stops spreadsheet apps from running text as a formula.
  const cell = x => `"${String(x).replace(/^[=+\-@\t]/, "'$&").replace(/"/g, '""')}"`;
  const rows = [['Date', 'Time in', 'Time out', 'Name', 'Roll number', 'Training'], ...visits.map(v => [v.date, v.in, v.out, v.name, v.roll, v.exercises.map(describe).join('; ')])];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = 'gym-visits.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('date').value = $('date').max = day(new Date()); show(0); render();
const tour = ['squat', 'deadlift', 'swing', 'jump']; let turn = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => hero.set(tour[++turn % tour.length]), 6000);
$('form').addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid')) fail(''); });
