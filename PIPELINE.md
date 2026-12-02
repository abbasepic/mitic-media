# Mitic daily reel pipeline

Page: instagram.com/mitic.ai (Persian). Brand: Mitic / میتیک, gold identity.
Palette: night #0D0B08, raised #1C1811, ivory #F5EFE2, soft #ADA390, gold #F2B33D, glow #FFE1A0, deep #7F520C, ink #1A1205.
Fonts: Estedad (display, engine/EstedadVF.ttf), Vazirmatn (text).

## Content rules (from the owner, keep all)
- Remake the *scenario* of a high-performing source reel as an original Persian 2D animated story. Never repost, never translate verbatim, never use the source's footage, audio, logos or characters.
- Must fit Iran: no card-tap/NFC payment ideas, no foreign-only services. Rewards are an item the customer wants (e.g. hair wax), not "6th visit free".
- Currently NO Mitic promotion: no call to action, no "Mitic builds this", no end card, no logo watermark. The owner is testing pure content.
- Fast motion + sound effects. Captions: max 3 words per chunk, gold keywords.
- Length: end right after the last story line (reel 01 ended at 54s; aim 45–55s).
- Caption: hook line(s) + max 5 Persian hashtags, no CTA, no link.
- Do not DM creators. Browse Instagram slowly.

## Steps (cloud only — the owner's Mac is NOT needed)
1. Hunt: read hunt/latest.json (written weekly by the `hunt` GitHub Action through Apify; reels ranked by views ÷ account median). If it is older than 8 days or empty, dispatch it: `gh api -X POST repos/abbasepic/mitic-media/actions/workflows/hunt.yml/dispatches -f ref=main`, wait ~3–5 min, `git pull`. Skip used reels; pick the best one that fits the content rules. Use its caption to understand the idea.
2. Write a Persian script with the same beats in our own words. Run it through the ig-reel / ig-human skills if installed.
3. Voice: ElevenLabs creative_generate_speech, voice and model from state.json, ONE take (generations_count 1). Get the audio file URL (creative_get_generations / flow run status). The cloud container cannot reach ElevenLabs directly, so fetch it through GitHub: `gh api -X POST repos/abbasepic/mitic-media/actions/workflows/fetch.yml/dispatches -f ref=main -f "inputs[url]=<audio url>" -f "inputs[path]=tmp/vo_<date>.mp3"`, wait ~40 s, `git pull`. Speed up with ffmpeg atempo 1.08. (The same fetch workflow can download any public file, e.g. a source reel's video URL from hunt/latest.json if you really need to watch it.)
4. Timing: ffmpeg silencedetect (noise=-35dB, d=0.16) → engine/align.py → engine/mktl.py (edit TL scene list + gold words).
5. Scenes: write a new scene.js using engine/reel01/scene.js as the reference (person(), street(), shop(), phoneFrame(), card(), bubble(), jar() helpers, whip-in transitions, RTL post-processing). Keep each reel's files under engine/reelNN/.
6. SFX: engine/sfx.py (edit cue times), mix under the voice at volume 0.32, loudnorm I=-14 → mixn.wav.
7. Stills check with engine/still.js, then render in the background: `node render.js <DUR> out.mp4` (~3.3 fps, ~10 min), wait with a python sleep loop.
8. Approval happens THE NIGHT BEFORE on Telegram. The evening run (~21:43 Tehran) builds TOMORROW's reel: push the mp4 to reels/, record it in state.json as `pending` {file, caption, cover_ms, slot (tomorrow's date + slots[next_slot_index]), source, sent_at}, commit, then send it with `gh api -X POST repos/abbasepic/mitic-media/actions/workflows/tg-send.yml/dispatches -f ref=main -f "inputs[path]=reels/<file>.mp4" -f "inputs[text]=<caption + source reel + «فردا ساعت X منتشر می‌شه» + «برای انتشار تأییده بفرست، برای تغییر توضیح بده»>"` (also SendUserFile). Poll: every ~10 min dispatch `tg-inbox.yml`, wait ~40 s, `git pull`, read tg/inbox.json entries newer than sent_at. «تأییده»/«تایید»/«اوکی» = approved → step 9. Other text = change request → apply, re-render, update pending, resend, keep polling. Poll until ~00:30 Tehran, then stop; the morning check (~08:13) picks up a late approval from tg/inbox.json and keeps polling until 15 min before the slot. If still nothing then, send one Telegram note that the reel was not published, clear `pending`, keep the reel file for later. Never publish without approval.
9. After approval: schedule the pending reel with Metricool createScheduledPost (REEL, videoCoverMilliseconds on a good frame, https://raw.githubusercontent.com/abbasepic/mitic-media/main/reels/<file>) at the next slot from state.json, then delete the mp4 and tmp/ audio from the repo (Metricool keeps its own copy), advance next_slot_index, append to used_reels, clear `pending`, commit state.json, and confirm on Telegram (tg-send text).
