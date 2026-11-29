// The only file that touches the browser. To move to Supabase or Firebase later,
// replace load/save here (and make them async); nothing else needs to change.
const KEY = 'studify:v1';
export const store = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
  save(data) { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ } }
};
