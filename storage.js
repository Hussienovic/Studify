/* Persistence adapter. Replace this adapter with a Supabase/Firebase implementation later,
   while keeping the course data and UI-facing state contract stable. */
(() => {
  const KEY = 'studify-local-v1';
  const defaults = () => ({theme:'dark',attempts:[],questionHistory:{},answeredIds:[],revision:[],lastRoute:'#home'});
  window.StudifyStorage = {
    load(){ try { return {...defaults(), ...JSON.parse(localStorage.getItem(KEY)||'{}')}; } catch { return defaults(); } },
    save(state){ try { localStorage.setItem(KEY,JSON.stringify(state)); return true; } catch(error) { console.warn('Studify could not save local progress',error); return false; } },
    clear(){ try { localStorage.removeItem(KEY); } catch {} }
  };
})();
