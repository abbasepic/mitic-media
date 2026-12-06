# Learnings from published reels

(Weekly analysis appends here.)

## 2026-12-03 (nightly run, reel 04)
- Reel 01 (B, barbershop story, 54 s) after 29 h: 174 views, skip 23.6%, view rate 76.4%, avg watch 22.6 s (~42%), 1 share, 0 saves. Hook fine; weak shares/saves → endings now ask to "send to a friend who owns a shop".
- ElevenLabs credits nearly exhausted (≈14 left after reel 04). Each voice ≈ 1 credit/char; transcription of an 80 s source ≈ 1100 credits. Keep scripts ≤ ~330 chars until refilled; skip transcription when the source has on-screen captions.
- New Remotion engine reel (reel04): 2D flat, 33 s, renders locally in ~70 s with concurrency 2.
- Owner feedback (reel 04): the hook should announce the payoff up front ("۳ ترفند که بی‌سروصدا فروش رو می‌بره بالا") — state the list/number promise in the first seconds.

## 2026-12-04 (nightly run, no reel)
- Reel 03 (A, Snappfood pricing math, 3D shot-for-shot of arahumkm, question hook, 46 s, 14:20) after 31 h: 43.2K views, 34.5K reach, 912 saves, 442 shares, 31 comments, skip 24.5%, avg watch 23.3 s (~51%). Breakout. Money-math about a familiar Iranian app + numbers on screen = strong save/share. Exploit: more "how does [Iranian app/business] make money / price math" topics.
- Reel 01 (B, barbershop story, 2D character) flat at 243 views after 53 h.
- Run blocked: ElevenLabs credits exhausted (14 chars left, reset 2026-12-14). Owner asked: top up, or allow voiceless text+music reels.

## 2026-12-05 (weekly analysis)
Data: 2 published reels. Reel 03 (A, Snappfood pricing math, 3D, question hook, 46 s, 14:20): 74.9K views, 58.9K reach, 1844 saves, 1503 shares, 63 comments, skip 25.5%, avg watch 25.1 s (~55%), still growing. Reel 01 (B, barbershop story, 2D character, 54 s, 20:25): 326 views, skip 29.3%, ~37% watched. Followers 1 → 133 (+100 on the day of reel 03). Reel 04 stopped by owner. Every tag value has n=1, so playbook scores are provisional.
Rules for next week:
1. 70% of reels = type A money-math about a familiar Iranian app/business (how it prices, how it makes money), with real numbers visible on screen the whole time. This is what earned 57 saves+shares per 1k reach versus 20 for the story reel.
2. Frame 0 shows the number or the brand + price question, and the voice states the promise in the first 2 s ("۳ ترفند…", "این فرمول…"). No intro, no logo.
3. Target 35–46 s. Story reels (B) stay ≤ 40 s and deliver the insight before ~15 s.
4. Explore (≈30%): publish the first 2D flat / telotree-style neon reel, test a "number" hook, and try the 21:30 and 18:00 slots. Tag `experiment` on every reel so the next review can reach n ≥ 3.
5. Every ending says "save this / send it to a friend who has a [business]" + follow CTA, and the caption asks one comment question.
6. Voice is now Microsoft TTS until ElevenLabs resets on 12-14. Watch whether skip rate rises above ~30% on TTS reels; if it does, prefer the stronger first-frame visual over voice.
Note: Metricool returns retention/durationSeconds = null; use averageWatchTime / length_s.

## 2026-12-05 (nightly run, reel 08)
- Metrics: no change since the weekly read (Metricool not refreshed); no alarms (skip 25–29%). Reels 06/07 published today, first numbers tomorrow.
- Reel 08 = shot-for-shot remake of tapcard.fidelizacion DgaxC50I0YB (6.1M views, 6.3K comments, 38 s): barbershop, "if I had a…" hook, 3 numbered tactics, comment «صندلی». Built in Remotion with flat SVG characters (Face/Profile/HandPhone/StampCard in remotion/src/reel08/kit8.tsx — reusable for any character-based source). 6 compare rounds (~70 timestamps); voice 47 s → pauses trimmed to 0.24 s + atempo 1.12 → 38.6 s, beat anchors almost 1:1 with the source.
- Slot rotation: reel 07 used 21:30, so reel 08 tests 13:00; next_slot_index → 2 (18:00).
- ElevenLabs: transcription of a 38 s source = 345 credits, 700-char voice = 701 credits; ~5.9k left.
- Watch window closed 00:25 with no Telegram reply → reel 08 publishes 2026-12-06 13:00.

## 2026-12-06 (nightly run, reel 09)
- Metrics (≥24 h): reel 07 (C, clinic, 71 s, 21:30) ALARM: skip 61.9 %, avg watch 8.9 s (~13 %), 175 views. Reel 06 (C, telotree restaurant, 115 s): 1.8K views, skip 46.1 %, avg watch 24.5 s (~21 %), 27 comments (keyword «منو») + 61 saves + 41 shares → best lead reel so far, but too long. Reel 03 still growing (78K views). Long demo reels (70–115 s) lose people early → keep remakes ≤ ~45 s and pick short sources.
- Fix applied to reel 09: source of 35 s, whole hook line on screen at frame 0 with voice from frame 0.
- Reel 09 = shot-for-shot remake of torna.club DgEGU1jAteF (169K views, 1.65K comments, 35 s): café, "if I had a…" + 3 tactics, comment «کارت». Remotion reel09 (Street world with Cam zoom, Person/Phone/StampCard/Badge in Reel09.tsx — reusable for any storefront remake). 4 compare rounds (~45 timestamps). Voice beats landed within ±0.4 s of source beats after trimming pauses to 0.24 s + atempo 1.08 → 35.3 s.
- Slot rotation: 18:00 used → next_slot_index 0 (21:30). ElevenLabs ~4.9k left (transcribe 35 s = 322, voice 605).
- Watch window closed 00:30 with no Telegram reply → reel 09 publishes 2026-12-07 18:00.
