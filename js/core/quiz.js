export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Unseen questions first (random order). Then the ones seen longest ago;
// on a tie, questions last answered wrongly come first.
export function pick(pool, history, n = 5) {
  const fresh = shuffle(pool.filter(q => !history[q.id]));
  const seen = shuffle(pool.filter(q => history[q.id]))
    .sort((a, b) => history[a.id].last - history[b.id].last || history[a.id].ok - history[b.id].ok);
  return [...fresh, ...seen].slice(0, n);
}
