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
- `video-<id>.html` — watch page for one episode: player, `#titleBlock` (`.title-block` with `<h1>` + `<p>S1 E1</p>`), controls, modals.
  - Loads `watch.css?v=…`, `watch.js?v=…`, `liquid-glass.js?v=…`.
  - `watch.js`: click on `<h1>` opens details modal (`openModal()`); stage click toggles play/pause; `body.ui-hidden` fades `.title-block`.
- `watch.css` — watch page styles.
- `liquid-glass.js` — WebGL/SVG liquid glass; `AUTO_SELECTORS` list decides which elements get `data-glass` decoration automatically (`.yt-btn`, `.title-block h1`, `.back`, etc.).
- Version bump convention: when editing css/js shared files, bump `?v=` on the pages you touched (done in `video-114655.html` and `video-006u24ej.html`: watch.css?v=19, watch.js?v=12).

## Lecture Notes — REMOVED (2026-12-23)
- User asked to completely remove S1E1 & S1E2 notes pages and their notes buttons ("jo ep1 and ep2 ke notes ke page and botton hai naa for notes ke liye unko remove krde pura").
- Deleted: `notes-s1e1.html`, `notes-s1e2.html`, `notes.css`, `notes.js`, `pending.txt`.
- Removed `.notes-btn` markup from `video-114655.html` (S1E1) and `video-006u24ej.html` (S1E2), `.notes-btn` CSS from `watch.css`, `.notes-btn` from `liquid-glass.js` `AUTO_SELECTORS`, and `.notes-btn` special-casing in `watch.js`.
- Do NOT re-add notes pages or notes buttons unless the user explicitly asks.
