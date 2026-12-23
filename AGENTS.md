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
- `watch.css` — watch page styles; notes button styles appended at end (`.title-block .notes-btn`).
- `liquid-glass.js` — WebGL/SVG liquid glass; `AUTO_SELECTORS` list decides which elements get `data-glass` decoration automatically (`.yt-btn`, `.notes-btn`, `.title-block h1`, `.back`, etc.).

## Lecture Notes section (PowerPoint-style viewer)
Built from user's design: **right side = big slide image, left side = vertical thumbnail strip** (like PowerPoint), dark theme, liquid glass back button.
- `notes.css` — shared viewer styles (sidebar `238px`, thumbnails 16:9, active thumbnail coral border, stage, footer nav, mobile: thumbnails become top horizontal rail).
- `notes.js` — shared viewer logic: builds thumbnail strip from `window.NOTES_DECK.slides`, prev/next buttons, keyboard ← → ↑ ↓ PageUp/PageDown Space Home End, preloads neighbours.
  - **Delayed smooth scroll** on the thumbnail strip (`#thumbList`): `lenis.min.js` (same as Ola-Simulation, `lerp: 0.0625`) initialised on `listEl` wrapper (`initLenis()` in notes.js) — vertical on desktop, horizontal on mobile (≤860px, re-init on resize); `keepThumbVisible()` scrolls active thumb into view via `lenis.scrollTo()`. `notes-s1e1.html` loads `lenis.min.js` before `notes.js`.
  - **Wheel slide switching** (PowerPoint-style): wheel over `.notes-stage` → `onStageWheel` goes next/prev slide, one slide per gesture (170ms idle debounce to swallow trackpad inertia), `preventDefault` so the page doesn't scroll.
  - **Full screen**: `#fsBtn` in footer (`.notes-nav--fs`, expand/compress icons via `.ico-expand`/`.ico-compress`), keyboard `F`, double-click on slide. Uses native Fullscreen API on `document.documentElement` (+ webkit/ms fallbacks); state class `body.is-fs` + button `.is-on`. CSS handles icon swap.
    - In fullscreen the slide fills the whole viewport (`notes-stage` fixed inset 0, no padding/radius) and the top bar/footer overlay on top with auto-hide: entering fullscreen adds `body.ui-idle` (controls hidden); mousemove/pointerdown/touchstart shows them for 2.2s then hides again (`fsShowUI`). Arrow keys keep switching slides while controls are hidden.
    - `.slide-img` always uses `width/height 100%` + `object-fit: contain` (upscales to fill the available area; fullscreen = `100vw x 100vh`), so slides fill the screen instead of staying at natural 1280x720 size.
- `notes-s1e1.html` — **Lecture 1 (Session 1 Episode 1) notes page**; deck config is inline:
  ```js
  window.NOTES_DECK = { season:1, episode:1, title:'HOW TO START TRADING?', by:'Navmansh_sen23', slides:[ 'url', 'url', ... ] };
  ```
  Each entry in `slides` = direct image URL (1280×720). `''` (empty string) = placeholder skeleton ("Notes image coming soon") for slides not uploaded yet.
  Source slide images (already rendered from user's PPT): `C:\Users\2011\Downloads\png\trading notes\ep1\Slide1.PNG … Slide21.PNG` (21 slides, 1280×720). Full PPT: `C:\Users\2011\Downloads\trading notes.pptx`; PDF: `C:\Users\2011\Downloads\s1 ep1 .pdf`. (Downloads `png\trading notes\Slide22…81.PNG` belong to other lectures; `Slide100-102` are duplicates.)
- **Notes button on video page** — in `video-114655.html` inside `#titleBlock` right after `<p>S1 E1</p>`:
  ```html
  <a class="notes-btn" href="notes-s1e1.html" aria-label="Open Lecture 1 Episode 1 Notes by Navmansh_sen23">
    <svg …></svg>
    <span>Lecture 1 Episode 1 Notes by <b>Navmansh_sen23</b></span>
  </a>
  ```
  It is a liquid-glass pill (CSS in `watch.css` + `.notes-btn` added to `AUTO_SELECTORS` in `liquid-glass.js`). `watch.js` stage click + titleBlock keydown ignore clicks on `.notes-btn` so it doesn't play/pause video or open the details modal.
- Version bump convention: when editing css/js shared files, bump `?v=` on the pages you touched (done in `video-114655.html`: watch.css?v=18, watch.js?v=11, liquid-glass.js?v=12).
- Back button on notes page → `video-114655.html`.
- PDF download button (`.notes-pdf`) below the `Notes by Navmansh_sen23` badge in `.notes-top__side` (notes-s1e1.html) → ModelScope PDF direct link:
  `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/vector-hub-8472-107/repo?Revision=master&FilePath=s1%20ep1%20.pdf` (dataset `naveensharma/vector-hub-8472-107`, file `s1 ep1 .pdf`). Details in `pending.txt`.

## Current status — S1E1 notes (2026-12-23)
- Skeleton/viewer complete: `notes.css`, `notes.js`, `notes-s1e1.html`; button added on `video-114655.html`.
- Slides **1–14** images were uploaded to imageupload.app (unlisted, unlimited) earlier; direct URLs are in `NOTES_DECK.slides` in `notes-s1e1.html`.
- Slides **15–21** were uploaded to imageupload.app on 2026-12-23 (auto-upload; Slide15 single, Slide16–20 batch of 5, Slide21 single; Unlimited + Unlisted, all verified 206 `image/png` 1280×720 byte-size match) and wired into `NOTES_DECK.slides` positions 15–21 → **all 21 slides done, no placeholders left** ("Notes image coming soon" skeleton only appears if a URL is `''`).
- Fullscreen option added (2026-12-23): button in notes footer, `F` key, double-click on slide. Tested by user.
- **Standing instruction updated 2026-12-23**: images are ALWAYS uploaded to imageupload.app by the assistant itself ("images ko hamesha yaha pe hi upload karna hai"); skill `image-upload-handoff` updated accordingly.

## Pending / "and more" (baad me karna hai)
1. ~~Slides 15–21 of S1E1~~ — DONE 2026-12-23 (all 21 URLs in `notes-s1e1.html`).
2. More lectures notes pages: copy `notes-s1e1.html` → `notes-s1e2.html`, `notes-s1e3.html`, … (update title/eyebrow/by + `slides`), add matching liquid-glass `.notes-btn` in that episode's `video-*.html` inside `#titleBlock` (link text pattern: `Lecture <n> Episode <n> Notes by Navmansh_sen23`, href `notes-s1e<n>.html`), keep `notes.css` + `notes.js` shared.
3. Decide thumbs for pending slides when deck grows (optional: chapter-wise grouping like PowerPoint sections in the left strip).
4. Add a "Notes" entry point elsewhere (e.g. episode details modal / home) only if user asks.

## S1E1 mapping
- Lecture 1 Episode 1 video page: `video-114655.html` (title "HOW TO START TRADING? || BEGINNERS TRADING COURSE", `<p>S1 E1</p>`).
- Notes page: `notes-s1e1.html`.
