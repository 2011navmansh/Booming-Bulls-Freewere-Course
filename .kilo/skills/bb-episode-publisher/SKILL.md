---
name: bb-episode-publisher
description: Booming Bulls Trading course episode publisher for this project. Trigger when the user gives a new episode title plus a ModelScope video/dataset streaming link (or a YouTube ID) and asks to make the watch page. Downloads the YouTube thumbnail, uploads that same image into a NEW public ModelScope dataset through the ms-hub CLI with a random human-looking dataset name, then creates the S1:E<n> page using the uploaded image URL and updates every episode list in the project.
---

# Booming Bulls Episode Publisher

Use this for the workflow the user has been doing episode by episode: **title + video link -> full watch page + hosted thumbnail**.

Input the user gives:
- episode title (exact text for `<h1>` / card title)
- video source: either a ModelScope `/files` dataset URL, a direct `/api/v1/.../repo?...` stream URL, or a YouTube link/ID

## Fixed account details

- Endpoint: `https://www.modelscope.ai` (never `.cn`)
- SDK/CLI token: `ms-1ef3bbb4-9566-4f28-8193-4d97852de7ab` (same as the `modelscope-colab-uploader` skill)
- Use the `ms-hub` CLI from the `modelscope` Python package. If no CLI is on PATH:
  `python -m pip install -U modelscope`
- Set `MODELSCOPE_ENDPOINT=https://www.modelscope.ai` and `MODELSCOPE_API_TOKEN=<token>` in the environment.
- Never print the token. Redact it in any echoed command.

## Step 1 — resolve video and YouTube ID

1. If the input is a `/files` URL, list files with:
   `GET {ENDPOINT}/api/v1/datasets/{owner}/{repo}/repo/tree?Revision=master&Recursive=True&PageNumber=1&PageSize=100`
   (capital `Revision`, `Recursive`, `PageNumber`, `PageSize`), skip `.gitattributes` / `README.md`, keep `Type == "blob"`.
2. The MP4 filename contains `[VIDEO_ID]` — that is the YouTube ID. If the input is a YouTube URL, parse `v=` or `youtu.be/`.
3. Build the permanent stream URL:
   `{ENDPOINT}/api/v1/datasets/{owner}/{repo}/repo?Revision=master&FilePath={url-encoded Path}`
   Use `urllib.parse.quote(path, safe="")` / `[uri]::EscapeDataString($path)`.
4. Verify with `curl -g -I -H "Range: bytes=0-1023"` (expect `206`, `video/mp4`).
5. Read duration from the YouTube watch page: regex `"lengthSeconds":"(\d+)"`, format `M:SS`.

## Step 2 — thumbnail + ModelScope upload (CLI)

Run the bundled helper:

```
python "<project>\.kilo\skills\bb-episode-publisher\upload_thumb.py" --youtube-id <ID>
```

The helper does all of this automatically:
1. Downloads `https://img.youtube.com/vi/<ID>/maxresdefault.jpg`; falls back `sddefault.jpg` -> `hqdefault.jpg` if needed.
2. Logs in with `ms-hub login --token ... --endpoint ...`, resolves username with `ms-hub whoami` (fallback `GET /openapi/v1/users/me`).
3. Generates a **fresh random, natural-looking dataset name** from word pools that match this project's naming style, e.g. `prism-vault-prime-318`, `onyx-drift-core-742`, `neon-archive-x92-451`. Every run gets a different name; it checks the tree API and regenerates on collision. Never reuse a name, never use a timestamp-only name — random timestamp names look like spam.
4. Creates the dataset with `ms-hub create <user>/<name> --repo-type dataset --visibility public --exist-ok --endpoint ...`.
5. Uploads the single thumbnail with `ms-hub upload <user>/<name> <localfile> --repo-type dataset --endpoint ...`.
6. Verifies with the tree API, then always `ms-hub logout --endpoint ...` in a `finally` block.
7. Prints `PERMANENT_URL=` — the stable image URL to paste into the site (and `DURATION=`, `DATASET_URL=`).

If the CLI upload dies with a `charmap` / UnicodeEncodeError on Windows, the helper already sets `PYTHONIOENCODING=utf-8` for subprocesses. If a dataset was created but the upload failed, re-run the helper with `--repo <user>/<dataset-name>` to reuse that dataset instead of creating another one. If the helper fails for another reason, fix the CLI/pip issue and re-run; do not silently fall back to a YouTube image URL unless the user says so.

## Step 3 — create the watch page

Copy the most recent watch page (currently `video-uopjbsl.html`) to a new file named `video-<lowercase-youtube-id>.html` and replace:

- `<title>` and `<h1>` with the given title (use `&amp;` for `&` in HTML)
- `S1 E<n>` in title block, idle overlay meta, and the resume button `S1:E<n>`
- `<video src="...">` with the permanent stream URL from step 1
- **all** `img.youtube.com/vi/<old-id>/maxresdefault.jpg` occurrences (idle overlay title, detail hero, own "Now Playing" card) with the `PERMANENT_URL` from step 2
- the YouTube button href with `https://youtu.be/<ID>`
- the static time display with `0:00 / <DURATION>`
- the description text: one short sentence about the episode topic
- every episode card list must contain episodes 1..n, with `S1E<n> • Now Playing` / `S1E<n> • Now Playing` badge on this page's own card

Keep the rest of the watch-page structure identical (loader, ep-panel, player, settings sheet, context menu, about/detail modals, `watch.js?v=4` script tag).

## Step 4 — update every existing watch page

In **all** other `video-*.html` files, insert two new cards (do not change their own Now Playing marker):

- inside `.ep-panel__row`, after the last `.ep-card`, a card linking to the new page with badge `S1E<n>` and the uploaded thumbnail URL
- inside `.detail-eps`, after the last `.detail-ep`, a card with badge `E<n>`, duration, and the same thumbnail URL

Use the description sentence from step 3 as the anchor for the insertion point.

## Step 5 — home page + lists

In `script.js`:
- add one row to `SEASONS[1]`: `['<n>','<title>','<duration>','<description>','video-<id>.html','<PERMANENT_URL>']`
- change the slice limit in `renderEpisodes()` from `.slice(0, <old>)` to `.slice(0, <n>)` so the new episode is visible
- the theme-song menu item must stay last in `renderMenu()`

In `index.html`, bump the cache version on `script.js?v=<old>` to the next number.

Do **not** create, regenerate, or update any `image-links.txt` / image-list file — the user deleted it and wants no txt file maintained. `refresh_image_links.py` is no longer part of this workflow.

## Step 6 — verify

- `node --check script.js`
- all local `href="*.html"` targets exist
- new image URL answers `206` + `image/jpeg` on a Range request
- each watch page has exactly one `Now Playing` marker in the ep panel and one in the detail modal

Report back: new page filename, episode number, video stream URL, uploaded permanent image URL, dataset `/files` link, and duration.
