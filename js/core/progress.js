import { store } from './storage.js';

let db = store.load();
db.history ??= {};   // questionId -> { subject, lesson, seen, right, last, ok, attempt }
db.attempts ??= [];  // { scope, n, at, score, total }
const persist = () => store.save(db);

export const state = () => db;
export const setTheme = t => { db.theme = t; persist(); };

export function record(scope, answers) {
  const n = db.attempts.filter(a => a.scope === scope).length + 1;
  const now = Date.now();
  for (const { q, ok } of answers) {
    const h = db.history[q.id] || { subject: q.subject, lesson: q.lesson, seen: 0, right: 0 };
    h.seen++; h.right += ok ? 1 : 0; h.last = now; h.ok = ok ? 1 : 0; h.attempt = n;
    db.history[q.id] = h;
  }
  const score = answers.filter(a => a.ok).length;
  db.attempts.push({ scope, n, at: now, score, total: answers.length });
  persist();
  return score;
}

export function reset() { db = { history: {}, attempts: [], theme: db.theme }; persist(); }
