# Mitic content strategy (agreed with the owner, 2026-12-03)

## Business goal
Mitic (owner: Abbas Ansari) sits with business owners, diagnoses their problems, and builds custom AI tools for them:
booking systems, management dashboards, employee monitoring, AI agents — whatever the diagnosis calls for.
Sales happen in a free online meeting on Google Meet. The Instagram page must first attract an audience (follows),
then turn part of it into meetings.

## Strategy update (2026-12-05, overrides older rules below where they conflict)
- Owner's target: revenue, at least 100 million toman per month. Success = comment-keyword leads → DMs → Google Meet meetings → custom systems (setup fee + monthly support). Followers only matter as fuel.
- Main format now: "problem → systemic solution" reels for one industry at a time (telotree-style story of a named customer going through the system), ending with a soft «کامنت بذار [کلمه]» for that industry. Comment-keyword CTAs are allowed NOW (no need to wait for week 3). Still no prices and no hard sell.
- Visual identity: telotree-style 2D line art — white lines/figures/phones, Mitic-gold glow and accents, dot-grid black background, white pill labels — built shot-for-shot (PIPELINE.md).
- Owner, 2026-12-05: drop the clothing idea. Do NOT invent new solutions or scenarios. Every reel = the closest possible shot-for-shot remake of a high-performing source reel (same story, shots, timing, motion), only translated, dubbed and lightly Iranianized. The comment keyword follows the source's industry (e.g. restaurant «منو»). Measure keyword comments per 10k views per industry.
- Keep ~30 % reach content (money-math insights like reel 03 Snappfood, the best performer so far).

## Content mix
| Type | Share | Purpose | Ending |
|---|---|---|---|
| A. Business insight ("داستنی") — money math, operations, pricing psychology, management, "how does X make money" | ~60% | reach + follows | one soft line that a simple system / AI tool can solve or automate this (never "buy this") + follow CTA («فالو کن تا …») |
| B. "If I had a [barbershop/café/gym]…" — insight + the system that solves it | ~30% | interest in systems | the system shown as the solution + follow CTA; from week 3 also «کامنت بذار [کلمه]» |
| C. A Mitic-style system demo (booking, dashboard, monitoring, AI agent) as a feature tour | ~10% (from week 3) | leads | «کامنت بذار [کلمه]» / «دایرکت بده برای یه جلسه‌ی آنلاین رایگان» |

Weeks 1–2 (until ~2026-12-17): mostly type A, some B. Every video ends with a follow CTA. No comment-keyword CTA yet.
From week 3: add comment-keyword CTAs on B and C. (Comment→DM automation such as ManyChat is NOT set up yet; the owner answers DMs.)
Never a hard sell, no prices, no "Mitic builds this" slogans in type A. The brand is never a watermark.

## Reference accounts (study these; the owner's DMs to @mitic.ai from Abbas Ansari are all important references)
- Insight: eqtisadak, chitowri (Persian), kixik_tech (ends with a soft "you need a data team"), codigohumano.pro, almelilabs, potential.upside, indianconsumeracademy, ramzi_buildz, arahumkm
- Insight + system + comment CTA: tapcard.fidelizacion, torna.club, trytappi, calderon.academy, bookabot2026, expandfactoragency
- System demo + comment CTA: deeppilot.ia, codvex.dev, kelasumkmonline, spekgen, gymholic.uae
Pick topics that fit ANY business owner in Iran, not only loyalty cards. Do not use the same industry two days in a row.

## Production
- Shot-for-shot remake of a high-performing reel: same story beats, shots, timing and visual metaphors; translated, dubbed and lightly Iranianized (names, currency, local apps such as Snappfood). No hijab needed.
- Prefer 2D flat motion graphics (like gymholic, codvex, chitowri, eqtisadak). Use 3D only when the source is 3D and 2D would lose it.
- Never re-upload the source footage.

## Publishing (opt-out)
- The nightly run builds tomorrow's reel, schedules it in Metricool at the next slot, and sends the preview to Telegram.
- If the owner replies «نه» / «متوقف» / «stop» before the slot, set the post back to draft (updateScheduledPost draft:true). Any other text = change request → apply, re-render, replace the media.
- No answer = it publishes.

## Analysis
- Weekly (Saturday): read Metricool metrics for every published reel (views, reach, saves, shares, comments, follows if available), compare by type / topic / hook, send a short Persian report on Telegram, and append the learnings to `learnings.md` so later runs pick better topics and hooks.

## Autonomous optimization (owner asked the system to run and improve the page on its own, 2026-12-03)
Metrics available per reel from Metricool (network instagram, connector reels): views, reach, likes, comments, saved, shares, reposts,
averageWatchTime, retention (avg % watched), reelsViewRate (% watching > 3 s), reelsSkipRate (% swiping away in the first 3 s), durationSeconds.
Follower growth per day: connector evolution.

1. Every reel is tagged in state.json used_reels with: type (A/B/C), topic, industry, style (2d_flat / 2d_character / 3d), hook_type
   (question / number / shock / story / "if I had a…"), length_s, slot, cta, source_account, source_views.
2. Nightly, before choosing a source, read the latest metrics of reels published ≥ 24 h ago and store them in metrics.json (append, by reel).
3. Weekly (Saturday) recompute playbook.json: for each tag value, the average of skip rate (lower is better), retention, view rate,
   views, shares+saves per 1000 reach and follows gained around the publish day. Score = 0.35·(1−skip) + 0.25·retention + 0.2·log(views)
   + 0.2·(shares+saves)/reach, normalised. Need ≥ 3 reels for a tag value before trusting it.
4. Explore/exploit: ~70% of new reels use the best-scoring tag values, ~30% deliberately test something new or under-tested
   (a new hook type, style, length, topic or slot). Write which experiment each reel is in state.json.
5. Production fixes driven by metrics: skip rate > 50% → stronger first 1.5 s (big number or provocative question on screen at frame 0,
   no slow intro); retention < 30% → shorter cut, faster beats, remove slow middle; low shares → more practical/“send this to” endings.
6. Report every change of direction in the weekly Telegram report (what was tested, what won, what will change). Hard rules never change on
   their own: no source re-uploads, no Instagram DMs/follows, the owner's «نه» always wins, no hard selling before the owner says so.
