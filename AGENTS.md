# Booming Bulls Trading Course — Agent Notes

Static site (plain HTML/CSS/JS, no build step, no framework). Episodes = `video-*.html`, home = `index.html`.
Repo: `https://github.com/2011navmansh/Booming-Bulls-Freewere-Course.git` (root = `C:\Projects\Booming Bulls Trading course`).

## Standing rules for this project
- **Image uploads: ALWAYS auto-upload to `https://imageupload.app/en/free-image-hosting`** (see `image-upload-handoff` skill, updated 2026-12-23: "images ko hamesha yaha pe hi upload karna hai") — Unlimited + Unlisted, max 5 files per batch, verify links, wire into page. Other non-image files/commits/pushes: still ask the user first.
- **Do NOT run tests/typecheck/servers on your own** — the user tests himself.
- **Design comes from the user.** Implement exactly what is asked (e.g. "sirf skeleton banao" = only the page skeleton, no uploads/extras).
- Ask all questions in ONE short batch, then build immediately.
- Never touch other lecture pages when changing only one.

## Site structure (relevant files)
- `index.html` + `script.js` — season/episode data (`SEASONS`), renders `#episodes` cards. `index.html` loads `script.js?v=…`, `liquid-glass.js?v=…`.
  - Home page also has a **Notes** rail below the episodes rail (`#notesSec` → `#notesList`): same `.ep` cards/thumbnails as lectures, driven by `const NOTES = { 1: [[videoPage, notesPage], …] }` in `script.js` (`renderNotes()`, `makeRail()` shared by both rails). Current entries: E1 → `notes-s1e1.html`, E2 (`video-9pjqcm-tvrm.html`) → `notes-s1e2.html`, E21 → `notes-s1e3.html`.
  - Notes section has its own **Season selector** (`#notesSeason` / `#notesSeasonMenu`, same `.season` UI as the lectures selector) with independent state `notesSeason` (`renderNotesMenu()`, `pickNotesSeason()`). All seasons S1–S7 are listed; seasons without notes show "No notes yet" and select an empty state (`#notesEmpty`, hides `#notesRail` + `#notesTip`). Versions: `style.css?v=11`, `script.js?v=132`.
- `video-<id>.html` — watch page for one episode: player, `#titleBlock` (`.title-block` with `<h1>` + `<p>S1 E1</p>`), controls, modals.
  - Loads `watch.css?v=…`, `watch.js?v=…`, `liquid-glass.js?v=…`.
  - `watch.js`: click on `<h1>` opens details modal (`openModal()`); stage click toggles play/pause; `body.ui-hidden` fades `.title-block`.
- `watch.css` — watch page styles.
- `liquid-glass.js` — WebGL/SVG liquid glass; `AUTO_SELECTORS` list decides which elements get `data-glass` decoration automatically (`.yt-btn`, `.title-block h1`, `.back`, etc.).
- Version bump convention: when editing css/js shared files, bump `?v=` on the pages you touched (done in `video-114655.html` and `video-006u24ej.html`: watch.css?v=19, watch.js?v=12).

## Lecture Notes — S1E1 restored (2026-12-24)
- User asked to recreate the S1E1 notes page (PowerPoint-style), liquid-glass notes button under the video title, delayed smooth scroll (same Lenis lerp 0.0625 setup as Ola-Simulation), full-screen button showing the whole slide, arrow-key next/prev, and a top `download.zip` button.
- Files: `notes-s1e1.html`, `notes.css?v=6`, `notes.js?v=6` (+ existing `lenis.min.js`).
- S1E1 slides source: `C:\Users\2011\Downloads\trading notes\ep1` — 11 slides (Slide1–Slide11.PNG, 1280×720). Uploaded to imageupload.app (Unlimited + Unlisted, batches of 5/5/1), all 11 verified HTTP 206 `image/png`, 1280×720, byte-size matches local file, wired in `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/ab594e0dfa7eeaeda1ff.png
  - 02 Slide2.PNG → https://i.imageupload.app/434ead165107a5adc554.png
  - 03 Slide3.PNG → https://i.imageupload.app/c9bc42af4fd77837a191.png
  - 04 Slide4.PNG → https://i.imageupload.app/48aec599b0b14925e922.png
  - 05 Slide5.PNG → https://i.imageupload.app/0dcb970d3a9b10050ff7.png
  - 06 Slide6.PNG → https://i.imageupload.app/40207b7659848f7bcf8c.png
  - 07 Slide7.PNG → https://i.imageupload.app/fd475c0697663c769f9c.png
  - 08 Slide8.PNG → https://i.imageupload.app/0ed9581537a9c0fb3793.png
  - 09 Slide9.PNG → https://i.imageupload.app/85f7453a78fbbd9885cf.png
  - 10 Slide10.PNG → https://i.imageupload.app/7db0570713fa46241add.png
  - 11 Slide11.PNG → https://i.imageupload.app/9427235eda9634391772.png
- Top buttons in `notes-s1e1.html`: "Download PDF Notes" (dl.linkhost `naveensharma/vector-hub-8472-107` `s1 ep1 .pdf`, verified 206) + "download.zip" (`https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/pixel-forge-edge-868/repo?Revision=master&FilePath=ep1.zip`, verified 206, source dataset: https://www.modelscope.ai/datasets/naveensharma/pixel-forge-edge-868/files).
- `video-114655.html` (S1E1): liquid-glass `.notes-btn` under the title, text `HOW TO START TRADING? Notes By Navmansh_sen23`, links to `notes-s1e1.html`. `.notes-btn` is back in `liquid-glass.js` `AUTO_SELECTORS`, `watch.css` (appended) and `watch.js` guards. Versions bumped on `video-114655.html`: `watch.css?v=20`, `watch.js?v=13`, `liquid-glass.js?v=13`.
- S1E2 notes (old "What is Time Frame in Trading?" notes page) removed — that video is now S1E19 (`video-006u24ej.html`), notes button removed from it.

## Lecture Notes — S1E2 rebuilt for new video (2026-12-24)
- S1E2 is now `video-9pjqcm-tvrm.html` ("How to Start Trading the Right Way in 2026? || Step by Step"). Old `notes-s1e2.html` replaced with the new deck; `.notes-btn` added under `S1 E2` title (text `How to Start Trading the Right Way in 2026? Notes By Navmansh_sen23`), versions bumped on that page: `watch.css?v=20`, `watch.js?v=13`, `liquid-glass.js?v=13`.
- Slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 18 slides (Slide1–Slide18.PNG, 1280×720). Uploaded to imageupload.app (Unlimited + Unlisted, 4 parallel tabs 5+5+5+3), all 18 verified (Content-Length match; Slide1–5 also SHA256 match), wired into `notes-s1e2.html` `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/86efabf6faa066778156.png
  - 02 Slide2.PNG → https://i.imageupload.app/4084f8dba98eb9e321a9.png
  - 03 Slide3.PNG → https://i.imageupload.app/590d26e9fecb41a5b3c6.png
  - 04 Slide4.PNG → https://i.imageupload.app/9ce9ad11d1759498aa11.png
  - 05 Slide5.PNG → https://i.imageupload.app/14ced93c38fb201dc9fe.png
  - 06 Slide6.PNG → https://i.imageupload.app/6dadbc1f85862e81d065.png
  - 07 Slide7.PNG → https://i.imageupload.app/7ae94f6c1fb219c1c805.png
  - 08 Slide8.PNG → https://i.imageupload.app/ce4052c532641385c0b3.png
  - 09 Slide9.PNG → https://i.imageupload.app/811016372922dc40525d.png
  - 10 Slide10.PNG → https://i.imageupload.app/3fa1fb53f185b86f6ea3.png
  - 11 Slide11.PNG → https://i.imageupload.app/003b04878c2ea7c4f82c.png
  - 12 Slide12.PNG → https://i.imageupload.app/9c8b132b88daa985b49a.png
  - 13 Slide13.PNG → https://i.imageupload.app/0b0fbe98cd90dd0e72bb.png
  - 14 Slide14.PNG → https://i.imageupload.app/462ade3261c56a7d913b.png
  - 15 Slide15.PNG → https://i.imageupload.app/5427737088e8262b040a.png
  - 16 Slide16.PNG → https://i.imageupload.app/926019e2d39ae2a5537a.png
  - 17 Slide17.PNG → https://i.imageupload.app/7784c77b951d40465cee.png
  - 18 Slide18.PNG → https://i.imageupload.app/1d1a3e48849752628a33.png
- `notes-s1e2.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/tensor-bay-core-190/repo?Revision=master&FilePath=s1%20ep%202.pdf` (verified 206, 3369490 bytes = local `s1 ep 2.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/tensor-bay-core-190/files). No zip button for S1E2 (old `vector-hub-prime-572` ep2.zip is the old lecture's zip, not reused).
