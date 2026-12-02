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

## Steps
1. Hunt: open each source in `state.json` in the logged-in browser (built-in Claude browser has @mitic.ai) at /<user>/reels/, read view counts, rank by multiple over the account median. Skip anything in `used_reels`. Pick the best one that fits the rules.
2. Read the source caption/idea (og:description of /reel/<sc>/); do not download unless needed for understanding (ask the owner before downloading).
3. Write a Persian script with the same beats in our own words. Run it through the ig-reel / ig-human skills if installed.
4. Voice: ElevenLabs creative_generate_speech, voice and model from state.json, ONE take (generations_count 1). Download: open the signed URL in a browser tab so it lands in ~/Downloads on the Mac, then device_stage_files. Speed up with ffmpeg atempo 1.08.
5. Timing: ffmpeg silencedetect (noise=-35dB, d=0.16) → engine/align.py → engine/mktl.py (edit TL scene list + gold words).
6. Scenes: write a new scene.js using engine/reel01/scene.js as the reference (person(), street(), shop(), phoneFrame(), card(), bubble(), jar() helpers, whip-in transitions, RTL post-processing).
7. SFX: engine/sfx.py (edit cue times), mix under the voice at volume 0.32, loudnorm I=-14.
8. Stills check with engine/still.js, then render in the background: `node render.js <DUR> out.mp4` (~3.3 fps, ~10 min), wait with a python sleep loop.
9. Send the video + caption to the owner (SendUserMessage + SendUserFile, also commit to ~/Downloads on the Mac) and WAIT for approval. Never publish without the owner's "تأییده".
10. After approval: push the mp4 to this repo under reels/, schedule with Metricool createScheduledPost (REEL, videoCoverMilliseconds on a good frame, raw.githubusercontent URL) at the next slot from state.json, then delete the mp4 from the repo (Metricool keeps its own copy), advance next_slot_index, append to used_reels, commit state.json.
