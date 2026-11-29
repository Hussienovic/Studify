# Studify
Static site, no build step. Put these files at the root of a GitHub Pages repo.
- `js/data/`: lessons and questions (add a subject file, then list it in `index.js`). Never change a question `id` once published.
- `js/core/`: quiz selection and progress, with no UI code. `storage.js` is the only file that touches localStorage.
- `js/app.js` and `css/`: the interface. Paths are relative and routing uses `#/`, so the same files work inside Capacitor or Tauri later.
- Bump `V` in `sw.js` whenever you change files so installed copies refresh.
