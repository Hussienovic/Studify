import { subjects, bySlug, allQuestions } from './data/index.js';
import { state, setTheme, record, reset } from './core/progress.js';
import { pick, shuffle } from './core/quiz.js';

const app = document.getElementById('app');
const H = () => state().history;
const seenOf = s => s.questions.filter(q => H()[q.id]).length;
const icons = {
  literature: '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
  civilization: '<path d="M3 9l9-5 9 5M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18"/>',
  ttu: '<path d="M5 6h14M12 6v13"/>'
};
const icon = id => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id] || ''}</svg>`;
const points = l => `<ul class="pts">${l.points.map(p => `<li>${p}</li>`).join('')}</ul>`;
const missed = () => allQuestions().filter(q => H()[q.id] && H()[q.id].ok === 0);

function home() {
  app.innerHTML = `
  <section class="hero">
    <h1>Made for the next generation of English students.</h1>
    <p class="who">First Year · English Studies · Algeria<br>Academic Year 2026/2027</p>
    <p class="lead">Read the lesson, test yourself, then go back over what you got wrong.</p>
    <button class="btn" data-go="courses">Start studying</button>
  </section>
  <h2 id="courses">Courses</h2>
  ${subjects.map(s => `<a class="row" href="#/s/${s.id}">${icon(s.id)}<span><b>${s.title}</b><span class="muted">${s.full}, semester ${s.semester}</span></span><span aria-hidden="true">›</span></a>`).join('')}
  <p class="muted">More subjects and semesters will be added.</p>
  <h2>How it works</h2>
  <ol class="steps"><li>Read a lesson.</li><li>Take a short quiz on it. Questions you haven’t seen come first.</li><li>Revise what you missed.</li></ol>`;
}

function subject(id) {
  const s = bySlug(id); if (!s) return nf();
  app.innerHTML = `<a class="back" href="#/">Courses</a><h1>${s.title}</h1>
  <p class="lead">${s.full}, semester ${s.semester}. You have seen ${seenOf(s)} of ${s.questions.length} questions.</p>
  <a class="btn" href="#/quiz/${s.id}">Mixed quiz</a>
  <h2>Lessons</h2>
  ${s.lessons.map(l => `<details class="les"><summary>${l.title}</summary>${points(l)}<a class="btn ghost" href="#/quiz/${s.id}/${l.id}">Test yourself</a></details>`).join('')}`;
}

let run = null;
const backTo = () => run.a === 'missed' ? '#/revision' : `#/s/${run.a}`;

function quiz(a, b) {
  let pool, title;
  if (a === 'missed') { pool = missed(); title = 'Questions you missed'; }
  else {
    const s = bySlug(a); if (!s) return nf();
    const l = b && s.lessons.find(x => x.id === b);
    pool = s.questions.filter(q => !b || q.lesson === b).map(q => ({ ...q, subject: s.id }));
    title = l ? l.title : s.title + ', mixed';
  }
  if (!pool.length) {
    app.innerHTML = `<a class="back" href="#/revision">Revision</a><h1>Nothing to go over</h1><p class="lead">You have no missed questions right now. Take a quiz first; anything you get wrong will show up here.</p>`;
    return;
  }
  run = { a, b, scope: [a, b].filter(Boolean).join('/'), title, i: 0, ans: [],
    qs: pick(pool, H(), 5).map(q => ({ ...q, opts: shuffle([q.a, ...q.w]) })) };
  step();
}

function step() {
  const { qs, i, title } = run, q = qs[i];
  app.innerHTML = `<a class="back" href="${backTo()}">Leave quiz</a>
  <div class="prog"><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><span>${i + 1}/${qs.length}</span></div>
  <p class="muted">${title}</p><h1 class="qt">${q.text}</h1>
  <div>${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCD'[k]}</b><span>${o}</span></button>`).join('')}</div><div id="fb"></div>`;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.k));
}

function answer(k) {
  const q = run.qs[run.i], ok = q.opts[k] === q.a;
  run.ans.push({ q, ok });
  app.querySelectorAll('.opt').forEach((b, j) => {
    b.disabled = true;
    if (q.opts[j] === q.a) b.classList.add('right'); else if (j === k) b.classList.add('wrong');
  });
  const last = run.i === run.qs.length - 1;
  document.getElementById('fb').innerHTML = `<p class="say">${ok ? 'Right.' : 'Not quite. The answer is: ' + q.a}</p><button class="btn" id="nx">${last ? 'See results' : 'Next'}</button>`;
  const nx = document.getElementById('nx'); nx.focus();
  nx.onclick = () => last ? done() : (run.i++, step());
}

function done() {
  const n = run.ans.length, sc = record(run.scope, run.ans), miss = run.ans.filter(x => !x.ok);
  const msg = sc === n ? 'Clean sweep.' : sc / n >= .6 ? 'Good. Revision keeps the ones you missed for later.' : 'Worth another read of the lesson, then try again.';
  app.innerHTML = `<h1>${sc} out of ${n}</h1><p class="lead">${msg}</p>
  ${miss.length ? `<h2>Go over these</h2>${miss.map(x => `<div class="miss"><p>${x.q.text}</p><p class="muted">${x.q.a}</p></div>`).join('')}` : ''}
  <div class="acts"><button class="btn" id="again">Another round</button><a class="btn ghost" href="${backTo()}">Back</a></div>`;
  document.getElementById('again').onclick = () => quiz(run.a, run.b);
}

function revision() {
  const m = missed().length;
  app.innerHTML = `<h1>Revision</h1><p class="lead">Every lesson in short form, and a way back to what you got wrong.</p>
  ${m ? `<a class="btn" href="#/quiz/missed">Go over ${m} missed question${m > 1 ? 's' : ''}</a>` : '<p class="muted">Nothing missed yet. Once you finish a quiz, wrong answers will wait here.</p>'}
  ${subjects.map(s => `<h2>${s.title}</h2>${s.lessons.map(l => `<h3>${l.title}</h3>${points(l)}`).join('')}`).join('')}`;
}

function stats() {
  const h = Object.values(H()), seen = h.reduce((n, x) => n + x.seen, 0), right = h.reduce((n, x) => n + x.right, 0);
  const at = state().attempts;
  const name = sc => { const [a, b] = sc.split('/'); if (a === 'missed') return 'Missed questions'; const s = bySlug(a); return b ? s.lessons.find(l => l.id === b).title : s.title + ', mixed'; };
  app.innerHTML = `<h1>Your progress</h1>
  <div class="stat"><div><strong>${at.length}</strong>quizzes</div><div><strong>${seen}</strong>answers</div><div><strong>${seen ? Math.round(right / seen * 100) : 0}%</strong>correct</div></div>
  <h2>Questions seen</h2>
  ${subjects.map(s => `<b>${s.title}</b> <span class="muted">${seenOf(s)} of ${s.questions.length}</span><div class="meter"><i style="width:${seenOf(s) / s.questions.length * 100}%"></i></div>`).join('')}
  ${at.length ? `<h2>Recent quizzes</h2>${at.slice(-5).reverse().map(x => `<div class="miss"><p>${name(x.scope)}</p><p class="muted">${x.score}/${x.total}, ${new Date(x.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p></div>`).join('')}` : ''}
  <p class="muted" style="margin-top:24px">Your progress is saved in this browser on this device. Clearing your browser data erases it, and it doesn’t follow you to another device.</p>
  <div class="acts"><button class="btn ghost" id="rs">Erase my progress</button></div>`;
  document.getElementById('rs').onclick = () => { if (confirm('Erase all your quiz history on this device?')) { reset(); stats(); } };
}

function credits() {
  app.innerHTML = `<div class="cred"><h1>Made by a student. Shared with students.</h1>
  <p>Studify started with a simple idea: studying at university shouldn’t have to be unnecessarily complicated.</p>
  <p>Created by a fellow university student for First-Year English Language students in Algeria, Studify brings together organized lectures, revision materials, quizzes and written exercises in one place.</p>
  <p>University programs and available educational materials were gathered, organized and transformed into an accessible revision experience.</p>
  <p>Every resource is designed to help students understand their lessons, remember what matters and prepare for their examinations.</p>
  <p>No complicated systems. No unnecessary barriers. Just useful study materials, freely shared with fellow students.</p>
  <p class="big">Built with effort. Shared with purpose. Free for everyone.</p>
  <p class="muted">Studify is an independent project. It is not affiliated with any university.</p></div>`;
}

function nf() { app.innerHTML = `<h1>Page not found</h1><a class="btn" href="#/">Back to home</a>`; }

function route() {
  const [, r, a, b] = location.hash.split('/');
  const m = { s: () => subject(a), quiz: () => quiz(a, b), revision, stats, credits };
  (!r ? home : (m[r] || nf))();
  const cur = ['revision', 'stats', 'credits'].includes(r) ? `#/${r}` : (!r || r === 's' || r === 'quiz') ? '#/' : '';
  document.querySelectorAll('nav a').forEach(l => l.toggleAttribute('aria-current', l.getAttribute('href') === cur));
  window.scrollTo(0, 0);
}

const themeBtn = document.getElementById('theme');
const paintTheme = () => { themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾'; };
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; setTheme(t); paintTheme();
};
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) document.getElementById(g.dataset.go).scrollIntoView({ behavior: 'smooth' }); });
addEventListener('hashchange', route);
paintTheme(); route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
