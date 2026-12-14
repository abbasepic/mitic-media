# Mitic content machine (client reels)

Goal: for each client, find a reel that went viral in its niche (or an adjacent one), rebuild it shot by shot personalised for the client's brand, and deliver an excellent 9:16 reel. The owner approves twice: the source pick and the final cut.

## Stations
1. **Client profile** — `clients/<id>/profile.json` + `logo.*` + real product photos (`clients/<id>/photos/`).
2. **Hunter** — Apify (instagram hashtag/search/profile scrapers) over `niche` + `adjacent_niches`; score = views / followers of the source account (outlier score), also likes+comments+shares per view; skip used sources (`clients/<id>/used.json`). Output top 10 with frames (reelinfo + fetch Actions).
3. **Shortlist (owner)** — send the top 3 with 3 frames each, views, outlier score and one-line reason to Telegram (tg-send, no client personal data); owner answers with 1/2/3.
4. **Director** — shot list with exact timings from the source (scene cuts), what to keep (hook, camera moves, pacing, ending), swaps from `visual_swaps`, then per clip: start-frame prompt (image model, logo/photos as references) + motion prompt (video model). Write `clients/<id>/jobs/<source>/plan.md`. Reference: `clients/najaf/jobs/Ddf6g9kCh5o/plan.md`.
5. **Generation** — preferred: Gemini API (Nano Banana for frames, Veo 3.1 image-to-video, 8 s clips, 2–3 takes per clip) via a GitHub Action with secret `GEMINI_API_KEY` (owner adds it himself). Fallback: owner runs the prompts in Google Flow and uploads the clips.
6. **QC + edit** — pick the best take per clip (logo legible, faces/props consistent, no artefacts; compare frames against the source with tools/cmp.sh), cut to the beat, end card with the logo, captions if any, loudnorm −14, export 1080×1920 h264.
7. **Approve + deliver** — preview to the owner; after OK deliver to the client (or schedule via Metricool if we manage their page).

## Learning loop
- Log every owner choice and rejection reason in `clients/<id>/feedback.json`; the director reads it first.
- After publishing, pull the reel's views/retention after 48 h and 7 days into `clients/<id>/results.json`; the hunter weights formats that performed for this client.

## Rules
- Rebuild the idea and structure, never copy the source's brand, text or audio. Music: Instagram's library at publish time, or licensed tracks.
- Persian/Arabic copy matched to the client's audience. No medical or price claims without the client's written OK.
