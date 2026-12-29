# Booming Bulls Trading Course — Agent Notes

Static site (plain HTML/CSS/JS, no build step, no framework). Episodes = `video-*.html`, home = `index.html`.
Repo: `https://github.com/2011navmansh/Booming-Bulls-Freewere-Course.git` (root = `C:\Projects\Booming Bulls Trading course`).

## Standing rules for this project
- **Image uploads: ALWAYS auto-upload to `https://imageupload.app/en/free-image-hosting`** (see `image-upload-handoff` skill, updated 2026-12-23: "images ko hamesha yaha pe hi upload karna hai") — Unlimited + Unlisted, max 5 files per batch, verify links, wire into page. Other non-image files/commits/pushes: still ask the user first.
  - **Browser rule (2026-12-26):** upload in the user's real **Brave** browser via OpenCode `browse` MCP (`tools.browse.*`), NOT the in-app opencode browser (`tools.browser.*`) — user said "opencode ke browse me nahi, brave me karo".
- **Do NOT run tests/typecheck/servers on your own** — the user tests himself.
- **Design comes from the user.** Implement exactly what is asked (e.g. "sirf skeleton banao" = only the page skeleton, no uploads/extras).
- Ask all questions in ONE short batch, then build immediately.
- Never touch other lecture pages when changing only one.

## Site structure (relevant files)
- `index.html` + `script.js` — season/episode data (`SEASONS`), renders `#episodes` cards. `index.html` loads `script.js?v=…`, `liquid-glass.js?v=…`.
  - Home page also has a **Notes** rail below the episodes rail (`#notesSec` → `#notesList`): same `.ep` cards/thumbnails as lectures, driven by `const NOTES = { 1: [[videoPage, notesPage], …] }` in `script.js` (`renderNotes()`, `makeRail()` shared by both rails). Current entries: E1 (`video-114655.html`) → `notes-s1e1.html`, E2 (`video-9pjqcm-tvrm.html`) → `notes-s1e2.html`, E3 (`video-ngecbdqxs00.html`) → `notes-s1e3.html`, E4 (`video-vuza5r97meq.html`) → `notes-s1e4.html`, E21 (`video-dq56as3e.html`) → `notes-s1e21.html`.
  - Notes section has its own **Season selector** (`#notesSeason` / `#notesSeasonMenu`, same `.season` UI as the lectures selector) with independent state `notesSeason` (`renderNotesMenu()`, `pickNotesSeason()`). All seasons S1–S7 are listed; seasons without notes show "No notes yet" and select an empty state (`#notesEmpty`, hides `#notesRail` + `#notesTip`). Versions: `style.css?v=11`, `script.js?v=134`.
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

## Lecture Notes — S1E3 built + old S1E3 page renamed to S1E21 (2026-12-25)
- Old `notes-s1e3.html` was actually the E21 "Candlestick Patterns" deck (`video-dq56as3e.html`, 41 slides) because episode numbering shifted. Renamed `notes-s1e3.html` → `notes-s1e21.html`; updated its references: `video-dq56as3e.html` `.notes-btn` href → `notes-s1e21.html`, `script.js` `NOTES[1]` entry → `['video-dq56as3e.html', 'notes-s1e21.html']`.
- New S1E3 = `video-ngecbdqxs00.html` ("Trading for Beginners 2026 || Complete Step-by-Step Roadmap", 23:24). Added `.notes-btn` under `S1 E3` (text `Trading for Beginners 2026 Notes By Navmansh_sen23`, href `notes-s1e3.html`), `NOTES[1]` entry `['video-ngecbdqxs00.html', 'notes-s1e3.html']` (between E2 and E21), bumped `index.html` to `script.js?v=133`.
- `notes-s1e3.html` built same as S1E2 (watch layout, PDF-only button, 24 slides, back → `video-ngecbdqxs00.html`).
- S1E3 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 24 slides (Slide1–Slide24.PNG, 1280×720). Uploaded to imageupload.app (Unlimited + Unlisted, 5 parallel tabs 5+5+5+5+4), all 24 verified HTTP 200 `image/png`, Content-Length == local size, wired in `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/80acc8105a513dd69fd6.png
  - 02 Slide2.PNG → https://i.imageupload.app/93a12951b7d34d2e1e9b.png
  - 03 Slide3.PNG → https://i.imageupload.app/ca33e510774ee95f5742.png
  - 04 Slide4.PNG → https://i.imageupload.app/3cf300f1bda9c005785f.png
  - 05 Slide5.PNG → https://i.imageupload.app/cdfe0de9956d09370234.png
  - 06 Slide6.PNG → https://i.imageupload.app/0462059884038e1c6b34.png
  - 07 Slide7.PNG → https://i.imageupload.app/59589ffa77f3286b7eaf.png
  - 08 Slide8.PNG → https://i.imageupload.app/4d01f9a6207482082d23.png
  - 09 Slide9.PNG → https://i.imageupload.app/99b9e0da6866afe9802b.png
  - 10 Slide10.PNG → https://i.imageupload.app/3adbc5658749291d7337.png
  - 11 Slide11.PNG → https://i.imageupload.app/72b5d14edd4cd4475fa8.png
  - 12 Slide12.PNG → https://i.imageupload.app/f54d5bdcfa43db25f4f2.png
  - 13 Slide13.PNG → https://i.imageupload.app/84047f6af5d15ce1e166.png
  - 14 Slide14.PNG → https://i.imageupload.app/503cde786c43ce118b2c.png
  - 15 Slide15.PNG → https://i.imageupload.app/02a4acc49fed2a226fd8.png
  - 16 Slide16.PNG → https://i.imageupload.app/f8aab3ec46f9c09dcddd.png
  - 17 Slide17.PNG → https://i.imageupload.app/6a3ee4bacdd07b924643.png
  - 18 Slide18.PNG → https://i.imageupload.app/3f94f0a1b1f7b1c397f5.png
  - 19 Slide19.PNG → https://i.imageupload.app/6a960290f6d78da60d64.png
  - 20 Slide20.PNG → https://i.imageupload.app/7796f571c00c7587777f.png
  - 21 Slide21.PNG → https://i.imageupload.app/14761cfe1acab46bd3bf.png
  - 22 Slide22.PNG → https://i.imageupload.app/baf1d0ce3bb852d00dae.png
  - 23 Slide23.PNG → https://i.imageupload.app/a9987080d5b2398d33ad.png
  - 24 Slide24.PNG → https://i.imageupload.app/149175bfe4324add48b3.png
- `notes-s1e3.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/nova-vault-lab-122/repo?Revision=master&FilePath=Slide1.pdf` (verified 206 range, 3718281 bytes; dataset blobs: `.gitattributes`, `README.md`, `Slide1.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/nova-vault-lab-122/files). No zip asset in that dataset → PDF-only button.

## Lecture Notes — S1E4 built (2026-12-25)
- S1E4 = `video-vuza5r97meq.html` ("BASIC WORDS IN TRADING!", 16:18). Added `.notes-btn` under `S1 E4` (text `BASIC WORDS IN TRADING! Notes By Navmansh_sen23`, href `notes-s1e4.html`), `NOTES[1]` entry `['video-vuza5r97meq.html', 'notes-s1e4.html']` (after E3, before E21), bumped `index.html` to `script.js?v=134`.
- `notes-s1e4.html` built same as S1E3 (watch layout, PDF-only button, 22 slides, back → `video-vuza5r97meq.html`).
- S1E4 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 22 slides (Slide1–Slide22.PNG). Uploaded to imageupload.app (Unlimited + Unlisted, 5 parallel tabs 5+5+5+5+2), all 22 verified HTTP 200 `image/png`, Content-Length == local size, wired in `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/6964c1e961034dedf07f.png
  - 02 Slide2.PNG → https://i.imageupload.app/43020a410114ff6aa63b.png
  - 03 Slide3.PNG → https://i.imageupload.app/b58cd7287836a8291921.png
  - 04 Slide4.PNG → https://i.imageupload.app/8c61eabb369826769345.png
  - 05 Slide5.PNG → https://i.imageupload.app/6aee97bce507cee79544.png
  - 06 Slide6.PNG → https://i.imageupload.app/6ca36c3f7f3ca5c8a936.png
  - 07 Slide7.PNG → https://i.imageupload.app/a75bf120fe85c8f45994.png
  - 08 Slide8.PNG → https://i.imageupload.app/b61a014d7808341d1472.png
  - 09 Slide9.PNG → https://i.imageupload.app/192415a9eb35f4f0623a.png
  - 10 Slide10.PNG → https://i.imageupload.app/d396f16edf3a6e80039a.png
  - 11 Slide11.PNG → https://i.imageupload.app/2fb86e0d9ba78a2cddc0.png
  - 12 Slide12.PNG → https://i.imageupload.app/6bf0f1bcc742765687e5.png
  - 13 Slide13.PNG → https://i.imageupload.app/966ad2a2c3058c2451be.png
  - 14 Slide14.PNG → https://i.imageupload.app/af7cb4d0a43a5ea1e4a8.png
  - 15 Slide15.PNG → https://i.imageupload.app/fcc82ec8a9c91b657cf3.png
  - 16 Slide16.PNG → https://i.imageupload.app/f842accbdbe258f54182.png
  - 17 Slide17.PNG → https://i.imageupload.app/0038b4490f6d9d0f5ae3.png
  - 18 Slide18.PNG → https://i.imageupload.app/800e923e90d7138c2790.png
  - 19 Slide19.PNG → https://i.imageupload.app/775c9daef3c5456ea0bf.png
  - 20 Slide20.PNG → https://i.imageupload.app/e41047c2db1883ba2da6.png
  - 21 Slide21.PNG → https://i.imageupload.app/e759292c639e255bef7d.png
  - 22 Slide22.PNG → https://i.imageupload.app/e2b729dd5fc8169bce7c.png
- `notes-s1e4.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/signal-lake-x92-533/repo?Revision=master&FilePath=Slide1.PNG-1.pdf` (verified 206 range, 14202866 bytes; dataset blobs: `.gitattributes`, `README.md`, `Slide1.PNG-1.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/signal-lake-x92-533/files). No zip asset → PDF-only button.

## Fullscreen — header/footer hidden (2026-12-25)
- In fullscreen (`body.is-fs`), `.notes-top` and `.notes-foot` are now fully hidden (`display: none`) so only the slide fills the screen — earlier they overlaid as fixed bars and reappeared on mouse move. Exit fullscreen: `F` key / double-click (Esc also exits native fullscreen). `notes.css` bumped to `?v=7` on all notes pages (s1e1, s1e2, s1e3, s1e4, s1e21).

## Notes cards show slide count (2026-12-26)
- `script.js`: `NOTES` entries are now `[videoPage, notesPage, slideCount]` — E1 11, E2 18, E3 24, E4 22, E5 15, E21 41. `epCardHtml(e, thumbIdx, i, href, meta)` takes optional `meta` overriding the `.ep__time` pill; `renderNotes()` passes `'<N> Slides'` so notes cards show slide count instead of video duration (lecture cards still show duration). `index.html` → `script.js?v=136`.

## Lecture Notes — S1E5 built (2026-12-26)
- S1E5 = `video-z0t-owvrugo.html` ("How to Control Losses as a Trader || Risk Management", 20:21). Added `.notes-btn` under `S1 E5` (text `How to Control Losses as a Trader || Risk Management Notes By Navmansh_sen23`, href `notes-s1e5.html`), `NOTES[1]` entry `['video-z0t-owvrugo.html', 'notes-s1e5.html']` (after E4, before E21), bumped `index.html` to `script.js?v=135`.
- `notes-s1e5.html` built same as S1E4 (watch layout, PDF-only button, 15 slides, back → `video-z0t-owvrugo.html`; `notes.css?v=7`, `notes.js?v=6`).
- S1E5 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 15 slides (Slide1–Slide15.PNG, 1280×720). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+5; Unlimited + Unlisted), all 15 verified HTTP 200 `image/png`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/ae77a1a88cbd0a5e5d30.png
  - 02 Slide2.PNG → https://i.imageupload.app/616da3c415451b609c31.png
  - 03 Slide3.PNG → https://i.imageupload.app/76da1439a719c6a60419.png
  - 04 Slide4.PNG → https://i.imageupload.app/630d14928021778fce73.png
  - 05 Slide5.PNG → https://i.imageupload.app/ffbfeaaaf5dd597dc993.png
  - 06 Slide6.PNG → https://i.imageupload.app/fdf44f159036c1ac04c1.png
  - 07 Slide7.PNG → https://i.imageupload.app/7343e10c35af62e8feb5.png
  - 08 Slide8.PNG → https://i.imageupload.app/c99456f24281d59ecc0d.png
  - 09 Slide9.PNG → https://i.imageupload.app/dbc45e415c7e2ecc10cf.png
  - 10 Slide10.PNG → https://i.imageupload.app/1ff3f4f77f5c3b80f790.png
  - 11 Slide11.PNG → https://i.imageupload.app/d3b80ca22ac64066ed3f.png
  - 12 Slide12.PNG → https://i.imageupload.app/e316d961beb2faa6eda8.png
  - 13 Slide13.PNG → https://i.imageupload.app/49fd9ff678de7442da9b.png
  - 14 Slide14.PNG → https://i.imageupload.app/9e9e8ff68aec111c3dab.png
  - 15 Slide15.PNG → https://i.imageupload.app/17fc03c15705fad8de6f.png
- `notes-s1e5.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/atlas-cache-prime-450/repo?Revision=master&FilePath=Slide1.PNG-1%20(1).pdf` (verified 206 range, 10872722 bytes; dataset blobs: `.gitattributes`, `README.md`, `Slide1.PNG-1 (1).pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/atlas-cache-prime-450/files). No zip asset → PDF-only button.

## Lecture Notes — S1E6 built (2026-12-27)
- S1E6 = `video-8knznl.html` ("What is PAPER TRADING? 📝📈", 11:00). Added `.notes-btn` under `S1 E6` (text `What is PAPER TRADING? Notes By Navmansh_sen23`, href `notes-s1e6.html`), `NOTES[1]` entry `['video-8knznl.html', 'notes-s1e6.html', 12]` (after E5, before E21), bumped `index.html` to `script.js?v=137`.
- `notes-s1e6.html` built same as S1E5 (watch layout, PDF-only button, 12 slides, back → `video-8knznl.html`; `notes.css?v=7`, `notes.js?v=6`).
- S1E6 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 12 slides (Slide1–Slide12.PNG, 1280×720). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+2; Unlimited + Unlisted), all 12 verified HTTP 200 `image/png`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.PNG → https://i.imageupload.app/2898f63cf6d9400970ce.png
  - 02 Slide2.PNG → https://i.imageupload.app/e23702ea7d53a2a21966.png
  - 03 Slide3.PNG → https://i.imageupload.app/be276c1665bd387fa50b.png
  - 04 Slide4.PNG → https://i.imageupload.app/7ded6eb90815e898b15e.png
  - 05 Slide5.PNG → https://i.imageupload.app/beb197d7204ca77d231b.png
  - 06 Slide6.PNG → https://i.imageupload.app/8572833b0802d94c09bb.png
  - 07 Slide7.PNG → https://i.imageupload.app/968099f35d008ad4f547.png
  - 08 Slide8.PNG → https://i.imageupload.app/ebaa90fb754a60865c8b.png
  - 09 Slide9.PNG → https://i.imageupload.app/30aa419801857b919bc5.png
  - 10 Slide10.PNG → https://i.imageupload.app/a427dc0d1f45de76ba27.png
  - 11 Slide11.PNG → https://i.imageupload.app/ac5fb02cd1a7f8b206ed.png
  - 12 Slide12.PNG → https://i.imageupload.app/fe2b4cdc59c1154fc523.png
- `notes-s1e6.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/lumen-archive-flux-721/repo?Revision=master&FilePath=Slide1.PNG-1.pdf` (verified 200, 6405298 bytes = local `Slide1.PNG-1.pdf`; dataset blobs: `.gitattributes`, `README.md`, `Slide1.PNG-1.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/lumen-archive-flux-721/files). No zip asset → PDF-only button.

## Notes pages — Next Episode button (2026-12-27)
- Added a green-accent `Next Episode` pill (`<a class="notes-pdf notes-next" href="notes-s1eN.html">`, skip-forward icon) inside `.notes-top__btns` on the notes pages that have a next notes deck: E1→E2, E2→E3, E3→E4, E4→E5, E5→E6. E6 (`notes-s1e6.html`) and E21 (`notes-s1e21.html`) have no next button (they are the last in the chain).
- `notes.css`: added `.notes-next` styles next to `.notes-zip` (`#7ff0b0` icon + border), bumped `notes.css?v=8` on all 7 notes pages.

## Notes pages — Previous Episode button (2026-12-27)
- Added a matching `Previous Episode` pill (`<a class="notes-pdf notes-prev" href="notes-s1eN.html">`, skip-back icon) before the Next button inside `.notes-top__btns`: E2→E1, E3→E2, E4→E3, E5→E4, E6→E5. E1 (`notes-s1e1.html`) and E21 (`notes-s1e21.html`) have no prev button.
- `notes.css`: `.notes-next, .notes-prev` share the green accent; bumped `notes.css?v=9` on all 7 notes pages.

## Lecture Notes — S1E7 built (2026-12-27)
- S1E7 = `video-ihevatcti3w.html` ("How to Use MT5 Mobile for Forex Trading | Complete MT5 Mobile Tutorial for Beginners 2026", 14:39). Added `.notes-btn` under `S1 E7`, `NOTES[1]` entry `['video-ihevatcti3w.html', 'notes-s1e7.html', 14]` (after E6, before E21), bumped `index.html` to `script.js?v=138`.
- `notes-s1e7.html` built same as S1E6 (watch layout, PDF-only button, 14 slides, back → `video-ihevatcti3w.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e6.html`), no Next. `notes-s1e6.html` got Next Episode → `notes-s1e7.html`. Chain: E1→E2→E3→E4→E5→E6→E7; E21 standalone.
- S1E7 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 14 slides (Slide1–Slide14.webp, 1280×720, VP8). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+4; Unlimited + Unlisted), all 14 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/efbe883265b0cf0abae2.webp
  - 02 Slide2.webp → https://i.imageupload.app/c9e80a83bf1223f2fa14.webp
  - 03 Slide3.webp → https://i.imageupload.app/d75e5dc6cb4f735eeb49.webp
  - 04 Slide4.webp → https://i.imageupload.app/4f01d42c9ee3c79d002f.webp
  - 05 Slide5.webp → https://i.imageupload.app/e75fa3882524e1f47f1b.webp
  - 06 Slide6.webp → https://i.imageupload.app/76217321b5c4e39660f8.webp
  - 07 Slide7.webp → https://i.imageupload.app/f0cb395814d2394c816c.webp
  - 08 Slide8.webp → https://i.imageupload.app/4b8ed34618802b162047.webp
  - 09 Slide9.webp → https://i.imageupload.app/0f7f0943f54d9a7050ba.webp
  - 10 Slide10.webp → https://i.imageupload.app/4d3b7afb2f36a2a42bd2.webp
  - 11 Slide11.webp → https://i.imageupload.app/2e9172feb6e297844365.webp
  - 12 Slide12.webp → https://i.imageupload.app/e1282ecb09c02db2f888.webp
  - 13 Slide13.webp → https://i.imageupload.app/8161ccd5788367122712.webp
  - 14 Slide14.webp → https://i.imageupload.app/431d40e4ada18fc7e4ad.webp
- `notes-s1e7.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/dataset-stream-edge-820/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 3935342 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/dataset-stream-edge-820/files).

## Detail popup rebuilt from SEASONS (2026-12-27)
- Clicking the video title opens `#detailModal`; its `.detail-eps` episode cards were stale hard-coded HTML (old order, wrong badges, wrong `Resume Sx:Ey`). Rebuilt `.detail-eps` in all 155 `video-*.html` pages that belong to `SEASONS` (seasons 1–7 from `script.js`) so each list follows the current `SEASONS[season]` order with correct `E{n}` badges, titles, descriptions, durations, thumbs (fallback `hqdefault.webp` for the empty thumb), `Sx:Ey • Now Playing` span on the current page's card, and `Resume Sx:Ey` label.
- The 28 extra course pages (S7 crypto 8, S8 forex 12, S9 stock 8: `*-crypto.html`, `*-forex.html`, `*-stock.html`, `*-s5.html` extras) were already consistent and left untouched.

## Lecture Notes — S1E8 built (2026-12-27)
- S1E8 = `video-py_nwxqpaxs.html` ("How to Use MT5 PC for Forex Trading | Complete MetaTrader 5 PC Tutorial for Beginners Hindi", 45:26). Added `.notes-btn` under `S1 E8`, `NOTES[1]` entry `['video-py_nwxqpaxs.html', 'notes-s1e8.html', 16]` (after E7, before E21), bumped `index.html` to `script.js?v=139`.
- `notes-s1e8.html` built same as S1E7 (watch layout, PDF-only button, 16 slides, back → `video-py_nwxqpaxs.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e7.html`), no Next. `notes-s1e7.html` got Next Episode → `notes-s1e8.html`. Chain: E1→…→E8; E21 standalone.
- S1E8 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 16 slides (Slide1–Slide16.webp, 1280×720). Uploaded in the user's Brave browser via `browse` MCP tools (4 tabs in parallel, 5+5+5+1; Unlimited + Unlisted), all 16 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/a5b906ad762b550be4e5.webp
  - 02 Slide2.webp → https://i.imageupload.app/49f14cd18d530bb01697.webp
  - 03 Slide3.webp → https://i.imageupload.app/75277b39c73db0201d3e.webp
  - 04 Slide4.webp → https://i.imageupload.app/b70c4078dd47c0866432.webp
  - 05 Slide5.webp → https://i.imageupload.app/83481f74ef4f61a6e54a.webp
  - 06 Slide6.webp → https://i.imageupload.app/c78e4c2e4643267eb5aa.webp
  - 07 Slide7.webp → https://i.imageupload.app/a22ad16fa92f17bdea53.webp
  - 08 Slide8.webp → https://i.imageupload.app/8e6ac9b1f918834881a4.webp
  - 09 Slide9.webp → https://i.imageupload.app/9486d31cbd3964cdb5f5.webp
  - 10 Slide10.webp → https://i.imageupload.app/9a163c05285caa2938d9.webp
  - 11 Slide11.webp → https://i.imageupload.app/e52c91873a7d2940ae2e.webp
  - 12 Slide12.webp → https://i.imageupload.app/2db3530d81400a37a63f.webp
  - 13 Slide13.webp → https://i.imageupload.app/2390d486ae5eb2ea5f8e.webp
  - 14 Slide14.webp → https://i.imageupload.app/f7d3f2762cc77c6ee6e0.webp
  - 15 Slide15.webp → https://i.imageupload.app/9ca7b8ff3abe28f1c549.webp
  - 16 Slide16.webp → https://i.imageupload.app/94e32ec0310326f80f5b.webp
- `notes-s1e8.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/echo-field-prime-398/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 21221772 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/echo-field-prime-398/files).

## Lecture Notes — S1E9 built (2026-12-27)
- S1E9 = `video-d6h01vp559i.html` ("WHAT IS NIFTY 50?", 11:51). Added `.notes-btn` under `S1 E9`, `NOTES[1]` entry `['video-d6h01vp559i.html', 'notes-s1e9.html', 13]` (after E8, before E21), bumped `index.html` to `script.js?v=140`.
- `notes-s1e9.html` built same as S1E8 (watch layout, PDF-only button, 13 slides, back → `video-d6h01vp559i.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e8.html`), no Next. `notes-s1e8.html` got Next Episode → `notes-s1e9.html`. Chain: E1→…→E9; E21 standalone.
- S1E9 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 13 slides (Slide1–Slide13.webp, 1280×720). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+3; Unlimited + Unlisted), all 13 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/859d28ccd00634a6c54a.webp
  - 02 Slide2.webp → https://i.imageupload.app/03a9572fbb795aac08a5.webp
  - 03 Slide3.webp → https://i.imageupload.app/8883e73c8e77b7f8a8cd.webp
  - 04 Slide4.webp → https://i.imageupload.app/48c6e96feb7388be4d62.webp
  - 05 Slide5.webp → https://i.imageupload.app/8bc7739e55d53b34db65.webp
  - 06 Slide6.webp → https://i.imageupload.app/ac9a86202286d5b9aab1.webp
  - 07 Slide7.webp → https://i.imageupload.app/1beb564127a1825fe78e.webp
  - 08 Slide8.webp → https://i.imageupload.app/158b437ed8cefab25eea.webp
  - 09 Slide9.webp → https://i.imageupload.app/ebb4b7e803f780eefe2c.webp
  - 10 Slide10.webp → https://i.imageupload.app/2cb485b845e016471ed4.webp
  - 11 Slide11.webp → https://i.imageupload.app/053c88ef9ba9ce7cc994.webp
  - 12 Slide12.webp → https://i.imageupload.app/5dfab4d4c09c061d9e71.webp
  - 13 Slide13.webp → https://i.imageupload.app/1ce1c6b26dd3f72471c4.webp
- `notes-s1e9.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/pixel-forge-one-312/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 3612921 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/pixel-forge-one-312/files).

## Lecture Notes — S1E10 built (2026-12-27)
- S1E10 = `video-jfn15q62jqo.html` ("Start STOCK MARKET TRADING in 2026! || Stock Market Course", 16:55). Added `.notes-btn` under `S1 E10`, `NOTES[1]` entry `['video-jfn15q62jqo.html', 'notes-s1e10.html', 19]` (after E9, before E21), bumped `index.html` to `script.js?v=141`.
- `notes-s1e10.html` built same as S1E9 (watch layout, PDF-only button, 19 slides, back → `video-jfn15q62jqo.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e9.html`), no Next. `notes-s1e9.html` got Next Episode → `notes-s1e10.html`. Chain: E1→…→E10; E21 standalone.
- S1E10 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 19 slides (Slide1–Slide19.JPG). Uploaded in the user's Brave browser via `browse` MCP tools (4 tabs in parallel, 5+5+5+4; Unlimited + Unlisted), all 19 verified HTTP 200 `image/jpeg`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.JPG → https://i.imageupload.app/23dd6d8c9ede8faea9bc.jpeg
  - 02 Slide2.JPG → https://i.imageupload.app/c419a510518e4c8ad90a.jpeg
  - 03 Slide3.JPG → https://i.imageupload.app/f824a24747eb6d200024.jpeg
  - 04 Slide4.JPG → https://i.imageupload.app/1452464519f827e2b66d.jpeg
  - 05 Slide5.JPG → https://i.imageupload.app/b98135c082a6dda21ddc.jpeg
  - 06 Slide6.JPG → https://i.imageupload.app/576cf92a6bf97b342aa5.jpeg
  - 07 Slide7.JPG → https://i.imageupload.app/cd53e6368ab55ef104c9.jpeg
  - 08 Slide8.JPG → https://i.imageupload.app/6033e32864fbcec72775.jpeg
  - 09 Slide9.JPG → https://i.imageupload.app/a577ec50438d6372a4bc.jpeg
  - 10 Slide10.JPG → https://i.imageupload.app/c13ff353f53d29a0e684.jpeg
  - 11 Slide11.JPG → https://i.imageupload.app/1711d770bebe2138ad8f.jpeg
  - 12 Slide12.JPG → https://i.imageupload.app/e474d3853bf136643cc6.jpeg
  - 13 Slide13.JPG → https://i.imageupload.app/a3b168ba6225d13a25e1.jpeg
  - 14 Slide14.JPG → https://i.imageupload.app/181475f421239bc6c4b2.jpeg
  - 15 Slide15.JPG → https://i.imageupload.app/946aad7d26540bc5e994.jpeg
  - 16 Slide16.JPG → https://i.imageupload.app/3a2d479aedbf1863a907.jpeg
  - 17 Slide17.JPG → https://i.imageupload.app/90b31db23fca9750e890.jpeg
  - 18 Slide18.JPG → https://i.imageupload.app/4ff37614876e0462d068.jpeg
  - 19 Slide19.JPG → https://i.imageupload.app/105460644207af575f27.jpeg
- `notes-s1e10.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/dataset-stream-lab-348/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 206 range, 3525021 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/dataset-stream-lab-348/files).

## Lecture Notes — S1E11 built (2026-12-28)
- S1E11 = `video-uevdu__mpbq.html` ("How to Start Investing in Stocks || Beginner’s Guide", 7:00). Added `.notes-btn` under `S1 E11`, `NOTES[1]` entry `['video-uevdu__mpbq.html', 'notes-s1e11.html', 12]` (after E10, before E21), bumped `index.html` to `script.js?v=142`.
- `notes-s1e11.html` built same as S1E10 (watch layout, PDF-only button, 12 slides, back → `video-uevdu__mpbq.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e10.html`), no Next. `notes-s1e10.html` got Next Episode → `notes-s1e11.html`. Chain: E1→…→E11; E21 standalone.
- S1E11 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 12 slides (Slide1–Slide12.JPG; PDF page count 12 matches). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+2; Unlimited + Unlisted), all 12 verified HTTP 200 `image/jpeg`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.JPG → https://i.imageupload.app/5564aad9cb4b9e5f98b5.jpeg
  - 02 Slide2.JPG → https://i.imageupload.app/80fd399af383714902b3.jpeg
  - 03 Slide3.JPG → https://i.imageupload.app/af59b0ad7530a81d8894.jpeg
  - 04 Slide4.JPG → https://i.imageupload.app/7068a1d4ed933e298def.jpeg
  - 05 Slide5.JPG → https://i.imageupload.app/b8bd0a2cf9af0feb0e97.jpeg
  - 06 Slide6.JPG → https://i.imageupload.app/bc024b4fc9434aa3bfd8.jpeg
  - 07 Slide7.JPG → https://i.imageupload.app/60b31901e12606f2a0f4.jpeg
  - 08 Slide8.JPG → https://i.imageupload.app/47cca65cbe6a4c30cfad.jpeg
  - 09 Slide9.JPG → https://i.imageupload.app/ffc44b1b655b8f0cec2f.jpeg
  - 10 Slide10.JPG → https://i.imageupload.app/b5f2fd773d286e6bb54d.jpeg
  - 11 Slide11.JPG → https://i.imageupload.app/12eaddc49fddbe126892.jpeg
  - 12 Slide12.JPG → https://i.imageupload.app/c6a79dec71427bc011a4.jpeg
- `notes-s1e11.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/atlas-cache-one-449/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 206 range, 2442174 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/atlas-cache-one-449/files).

## Lecture Notes — S1E12 built (2026-12-28)
- S1E12 = `video-ufsjq4wq-vg.html` ("Best Trading Style for Beginners? || Full Guide", 15:06). Added `.notes-btn` under `S1 E12`, `NOTES[1]` entry `['video-ufsjq4wq-vg.html', 'notes-s1e12.html', 13]` (after E11, before E21), bumped `index.html` to `script.js?v=143`.
- `notes-s1e12.html` built same as S1E11 (watch layout, PDF-only button, 13 slides, back → `video-ufsjq4wq-vg.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e11.html`), no Next. `notes-s1e11.html` got Next Episode → `notes-s1e12.html`. Chain: E1→…→E12; E21 standalone.
- S1E12 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 13 slides (Slide1–Slide13.webp). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+3; Unlimited + Unlisted), all 13 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/f9d1f34a80ef9b719a06.webp
  - 02 Slide2.webp → https://i.imageupload.app/00bb7927605114b401a2.webp
  - 03 Slide3.webp → https://i.imageupload.app/c842366f554d05779efb.webp
  - 04 Slide4.webp → https://i.imageupload.app/719badeb4a33c07d3ba6.webp
  - 05 Slide5.webp → https://i.imageupload.app/ea6c9ecb60bcb2421961.webp
  - 06 Slide6.webp → https://i.imageupload.app/139c616a227789f91346.webp
  - 07 Slide7.webp → https://i.imageupload.app/b965dfc5d40a774b46b1.webp
  - 08 Slide8.webp → https://i.imageupload.app/0d8dbd71a2b107d4cb49.webp
  - 09 Slide9.webp → https://i.imageupload.app/63c9efe1e53c2e409c01.webp
  - 10 Slide10.webp → https://i.imageupload.app/69fa773399f0fb3f962b.webp
  - 11 Slide11.webp → https://i.imageupload.app/dd2c6958823f619b94d4.webp
  - 12 Slide12.webp → https://i.imageupload.app/488ba4103611dfd1bbdf.webp
  - 13 Slide13.webp → https://i.imageupload.app/8e7239287fc4ba26e071.webp
- `notes-s1e12.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/tensor-bay-core-555/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 206 range, 14722046 bytes; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/tensor-bay-core-555/files).

## Lecture Notes — S1E13 built (2026-12-28)
- S1E13 = `video-mrg3p-6ctye.html` ("WHAT IS SHORT SELLING?", 9:42). Added `.notes-btn` under `S1 E13` (text `What is Short Selling? Notes By Navmansh_sen23`), `NOTES[1]` entry `['video-mrg3p-6ctye.html', 'notes-s1e13.html', 11]` (after E12, before E21), bumped `index.html` to `script.js?v=144`.
- `notes-s1e13.html` built same as S1E12 (watch layout, PDF-only button, 11 slides, back → `video-mrg3p-6ctye.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e12.html`), no Next. `notes-s1e12.html` got Next Episode → `notes-s1e13.html`. Chain: E1→…→E13; E21 standalone.
- S1E13 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 11 slides (Slide1–Slide11.webp, 1280×720). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+1; Unlimited + Unlisted), all 11 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/864c39eae5a69071e41c.webp
  - 02 Slide2.webp → https://i.imageupload.app/8384b5e58163eedeb30a.webp
  - 03 Slide3.webp → https://i.imageupload.app/897cf630e954f5bfcf5d.webp
  - 04 Slide4.webp → https://i.imageupload.app/a010f2658784edf5489b.webp
  - 05 Slide5.webp → https://i.imageupload.app/321c1c22d8099099b26a.webp
  - 06 Slide6.webp → https://i.imageupload.app/cedb3d0a0e1ef235cfcb.webp
  - 07 Slide7.webp → https://i.imageupload.app/e735c69a011e026a8ba1.webp
  - 08 Slide8.webp → https://i.imageupload.app/74059b59e2f39295afa5.webp
  - 09 Slide9.webp → https://i.imageupload.app/7207c8fa9dd4b944b4b6.webp
  - 10 Slide10.webp → https://i.imageupload.app/5815e3db7c0ff36e21ba.webp
  - 11 Slide11.webp → https://i.imageupload.app/ae25fa3aa1b95cb67828.webp
- `notes-s1e13.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/lumen-archive-core-943/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 1567993 bytes = local PDF; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/lumen-archive-core-943/files).

## Lecture Notes — S1E14 built (2026-12-29)
- S1E14 = `video-ydizmf33iui.html` ("What is INDIA VIX? || India's Volatility Index", 10:34). Added `.notes-btn` under `S1 E14` (text `What is INDIA VIX? Notes By Navmansh_sen23`), `NOTES[1]` entry `['video-ydizmf33iui.html', 'notes-s1e14.html', 15]` (after E13, before E21), bumped `index.html` to `script.js?v=145`.
- `notes-s1e14.html` built same as S1E13 (watch layout, PDF-only button, 15 slides, back → `video-ydizmf33iui.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e13.html`), no Next. `notes-s1e13.html` got Next Episode → `notes-s1e14.html`. Chain: E1→…→E14; E21 standalone.
- S1E14 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 15 slides (Slide1–Slide15.webp). Uploaded in the user's Brave browser via `browse` MCP tools (3 tabs in parallel, 5+5+5; Unlimited + Unlisted), all 15 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/d22703909e8c2d9c3058.webp
  - 02 Slide2.webp → https://i.imageupload.app/a2f2f47ceef3ad945abc.webp
  - 03 Slide3.webp → https://i.imageupload.app/78c199d77059993b729a.webp
  - 04 Slide4.webp → https://i.imageupload.app/6b11e090f5d0ea5b824d.webp
  - 05 Slide5.webp → https://i.imageupload.app/102d25e81ed7f9998479.webp
  - 06 Slide6.webp → https://i.imageupload.app/8e504f59e976d2fd1ded.webp
  - 07 Slide7.webp → https://i.imageupload.app/637bf9206f40194d477f.webp
  - 08 Slide8.webp → https://i.imageupload.app/bde37a41fa6a961c4a04.webp
  - 09 Slide9.webp → https://i.imageupload.app/74b648767d3109bd97ae.webp
  - 10 Slide10.webp → https://i.imageupload.app/1eed928f11c85664b710.webp
  - 11 Slide11.webp → https://i.imageupload.app/f5870cf224484b31965e.webp
  - 12 Slide12.webp → https://i.imageupload.app/990a8a3087fbb08fe096.webp
  - 13 Slide13.webp → https://i.imageupload.app/ffd0296e25881c91368a.webp
  - 14 Slide14.webp → https://i.imageupload.app/5bbc69405f7afe500660.webp
  - 15 Slide15.webp → https://i.imageupload.app/fec3022bdd48ea0494a2.webp
- `notes-s1e14.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/pixel-forge-prime-716/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 21910658 bytes = dataset PDF size; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/pixel-forge-prime-716/files).

## Video pages — back button always goes home (2026-12-28)
- All 183 `video-*.html` pages: the `.back` button changed from `onclick="history.back()"` to `onclick="location.href='index.html'"` so it always lands on the home page, no matter where the user came from.

## Lecture Notes — S1E15 built (2026-12-29)
- S1E15 = `video-8-bclxjoi04.html` ("How to Manage time for Trading?", 4:09). Added `.notes-btn` under `S1 E15` (text `How to Manage Time for Trading? Notes By Navmansh_sen23`), `NOTES[1]` entry `['video-8-bclxjoi04.html', 'notes-s1e15.html', 10]` (after E14, before E21), bumped `index.html` to `script.js?v=146`.
- `notes-s1e15.html` built same as S1E14 (watch layout, PDF-only button, 10 slides, back → `video-8-bclxjoi04.html`; `notes.css?v=9`, `notes.js?v=6`). Buttons: Download PDF Notes + Previous Episode (→ `notes-s1e14.html`), no Next. `notes-s1e14.html` got Next Episode → `notes-s1e15.html`. Chain: E1→…→E15; E21 standalone.
- S1E15 slides source: `C:\Users\2011\Downloads\New Microsoft PowerPoint Presentation` — 10 slides (Slide1–Slide10.webp). Uploaded in the user's Brave browser via `browse` MCP tools (2 tabs in parallel, 5+5; Unlimited + Unlisted), all 10 verified HTTP 200 `image/webp`, Content-Length == local size, wired into `window.NOTES_DECK.slides`:
  - 01 Slide1.webp → https://i.imageupload.app/371a803d3548a1459091.webp
  - 02 Slide2.webp → https://i.imageupload.app/0cc527aae2892a0b360f.webp
  - 03 Slide3.webp → https://i.imageupload.app/cb3189e14b6fb5eae889.webp
  - 04 Slide4.webp → https://i.imageupload.app/e49a55c575adce43340f.webp
  - 05 Slide5.webp → https://i.imageupload.app/602983db79b4c2dc2035.webp
  - 06 Slide6.webp → https://i.imageupload.app/12e2a9b09d80b2c5203f.webp
  - 07 Slide7.webp → https://i.imageupload.app/88b77e44407f2268f567.webp
  - 08 Slide8.webp → https://i.imageupload.app/f8bfa9d43c6d9269f3b4.webp
  - 09 Slide9.webp → https://i.imageupload.app/f2da85e9e4a2b2a259eb.webp
  - 10 Slide10.webp → https://i.imageupload.app/ebad0a103050a22396f5.webp
- `notes-s1e15.html` top button: "Download PDF Notes" → `https://dl.linkhost.dpdns.org/api/v1/datasets/naveensharma/nova-vault-zero-246/repo?Revision=master&FilePath=New%20Microsoft%20PowerPoint%20Presentation.pdf` (verified 200, 2683429 bytes = dataset PDF size; dataset blobs: `.gitattributes`, `README.md`, `New Microsoft PowerPoint Presentation.pdf`; source dataset: https://www.modelscope.ai/datasets/naveensharma/nova-vault-zero-246/files).
