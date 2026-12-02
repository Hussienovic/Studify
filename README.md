# Studify — First-Year English Studies (Algeria)

A mobile-first static revision website designed for GitHub Pages. The current build includes:

- Dark Emerald Depth and light Porcelain Mint themes.
- Homepage identifying the audience: First Year · English Studies · Algeria · Academic Year 2026/2027.
- Numbered lecture sequences for Literature S1 (Lectures 1–4), Civilization (existing class notes plus the supplied full-year Anglo-Saxon Culture and Civilization polycopié), LINGPHO (Linguistics and Phonetics), and TTU S1 (Lectures 1–8, with Lecture 7 explicitly marked missing).
- Source-grounded lecture pages, separate Semestre 1 / Semestre 2 areas, Revision Sheets, written practice with hidden model answers, lesson quizzes, and comprehensive subject quizzes. Literature includes the four supplied illustrated lecture sheets as supplementary learning sources.
- Occasional lilac key-idea cards and concise memory tricks in lectures, without turning every paragraph into a callout.
- Clear green correct-answer and red incorrect-answer feedback in quizzes and exercises.
- Entire lecture rows are clickable, including on mobile.
- Browser-local quiz history, answer exposure counts, scores, and a short revision queue for missed questions.
- PWA manifest and service worker for installability and basic offline caching.
- A Credits section as the final section of the homepage.

## Run locally

You can open `index.html` directly for basic browsing, but service-worker/PWA behavior requires a local HTTP server. For example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root (not the folder itself).
3. In repository Settings → Pages, select deployment from the `main` branch and `/ (root)`.
4. Wait for GitHub Pages to publish the site.

All asset paths are relative so the project can also run from a GitHub Pages project subpath.

## Local progress and privacy

Progress is stored through the isolated `storage.js` adapter in `localStorage` on the current browser and device. No account or server is used. It does not sync between devices, and clearing browser data can remove it. The storage functions are isolated in `app.js` and can later be replaced with a cloud adapter without changing the course data format.

## Content coverage and source limitations

- **Literature S1:** Lecture 1 combines the supplied introduction-to-literature infographic with the literary forms and genres lecture summary. Lecture 2 covers elements of fiction, Lecture 3 covers the short story, and Lecture 4 covers figurative language. The four additional infographics were supplied as supplementary course sources. Poetry is explicitly marked as left for Semester 2 in the supplied programme and is therefore not numbered as an available Semester 1 lecture.
- **Civilization class notes S1 (retained as a separate subsection):** seven lectures in the exact order of the handwritten class notes: 1 Civilization Generally, 2 The Celts, 3 The Romans (43–430 AD), 4 The Anglo-Saxons (430–853 AD), 5 The Viking Invasion of Britain and the Question of Kingship (853–1040), 6 The Norman Invasion of Britain and the Succession Issue (1040–1066), 7 National Policy and the Succession Issue (1066–). Content is transcribed and organized from the notes. Some handwriting is difficult to read and the notes are not a clean official programme PDF; verify the original notebook before relying on uncertain details.
- **TTU S1:** the supplied e-learning screenshots provide the course introduction/objectives (Lecture 1) and prerequisites (Lecture 2); the PDFs are numbered Lectures 3, 4, 5, 6, and 8. Lecture 7 is explicitly shown with a red MISSING badge because it does not appear in the official e-learning course materials supplied for this project. No Lecture 7 content has been invented. The references screenshot is not presented as a lecture.

Subject-wide quiz attempts contain up to 15 questions drawn from larger pools (253 for Civilization, 90 for Literature, 127 for TTU, and 54 for LINGPHO). Lesson quizzes draw from smaller per-lesson pools. Answer options are shuffled on every attempt and written at similar lengths so the correct answer is never recognisable by its shape, plus short interactive exercises, based on the supplied course files and supplementary lecture infographics. Question banks are intentionally modest. The interface prioritizes unseen questions, then the least recently encountered questions. The current per-lesson pools do not guarantee five full attempts without repetition; more source-grounded questions should be added as further course materials become available.


## LINGPHO coverage and source limits

- **Linguistics S1:** the ZIP contains a numbered nine-lesson series explicitly labelled *Linguistics (S1) – 2024/2025* (Dr. Lounaouci), from *Human Language (Origins and Definitions)* through *Sociolinguistics*. These nine lessons are included in order with the source wording preserved. Other first-year Linguistics handouts in the ZIP are included as clearly marked supplementary references, not silently inserted into the numbered sequence.
- **Phonetics:** *An Introduction to Phonetics* by Dr. Lynda Dali Youcef identifies itself as a first-year course and contains nine units, from *Varieties of English* through *Word Stress*. Its objectives explicitly say that it covers material typically taught in both the first and second semesters, but the document does **not** identify which individual units belong to S1 or S2. The units are therefore displayed provisionally in the Phonetics section under Semestre 1 with a visible warning that the semester allocation must be confirmed. This is not a claim that all nine units are S1.
- Additional L1 phonetics handouts (including articulators, place of articulation, English vowels, and phoneme/allophone) are placed inside the relevant unit as separate supplementary handout sections. The handwritten photo notes were reviewed as supporting material but were not used to silently invent or renumber official lectures.
- The second-year *Lectures of Phonetics* PDF and the *Lingphon Module/L2/S3* PDF are not treated as first-year S1 content. The student-made *summary Phonetic* PDF explicitly says it is not an official source and is not used as authoritative lecture wording. General English Grammar worksheets in the ZIP are not presented as LINGPHO lectures.

## Civilization full-year handout

- The supplied *Anglo-Saxon Culture and Civilization* polycopié by Dr. Fatiha Belmerabet contains a full-year table of contents: eight lecture entries in Semester 1 (British civilization) and six entries in Semester 2 (American history, settlements, slavery, and the slave trade). Both semesters have been added in the handout's original order.
- The previously existing seven Civilization class-note lectures have been retained in a separate S1 subsection rather than silently overwritten or merged with the different polycopié sequence. The new polycopié material is clearly separated as its own S1 subsection, and its American-history material appears under S2.
- Course wording is preserved in the verbatim lecture blocks. Studify-authored Revision Sheets are separate from the source text; lecture wording is not summarized or paraphrased.

## Structure

- `index.html` — page shell and homepage
- `styles.css` — design system and responsive layouts
- `data.js` — structured subject and lecture content
- `app.js` — navigation, quizzes, and UI behavior
- `storage.js` — browser-local persistence adapter, replaceable by a future cloud adapter
- `manifest.webmanifest`, `sw.js` — PWA support
- `assets/` — brand icons and provided design reference images

The two provided visual reference images are included as design reference files in `assets/`; the site does not display them as content.


## Learning supports

Civilization lectures underline dates (`.date-mark`, applied at render time in `app.js`) and show hierarchy diagrams for the Celtic, Roman, Anglo-Saxon and feudal systems. A diagram is defined as a `diagram` object on its section in `data.js` and appears directly after that section.

Lectures use selective memory cues, neutral side-by-side comparison tables, and lightly highlighted concrete examples where they clarify course material. Quizzes and exercises continue to provide active recall. These additions are clearly supplementary and do not replace the supplied course content.


## Releasing an update (service worker)

`sw.js` caches under `studify-static-<VERSION>`. When you change any site file, change `VERSION` at the top of `sw.js` (for example `v5-2026-12-10`). HTML, JS, CSS and the manifest are fetched network-first, so online users receive new files immediately; the cached copy is only used offline. Old caches are deleted on activation and open tabs reload once when the new worker takes control. Progress lives in `localStorage` under `studify-local-v1` and is not touched by updates.
