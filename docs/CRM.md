# Mitic CRM (crm.mitic.ir) — how it works

Owner-only sales CRM for Abbas Ansari. Goal: no lead is lost, every lead gets the next step at the right time, and the funnel (reel → comment → DM → number → call → meeting → proposal → contract) improves every week.

## Pieces
- **App:** `site/crm/index.html` (single file, no libraries, Persian RTL, Mitic gold). Served at https://crm.mitic.ir and /crm/ on the mitic-club Vercel project. Login = Supabase Auth email+password (owner only; RLS checks `crm_owner`).
- **Database:** Supabase project `mitic-leads` (`xuudcaqfphbudlmhibhn`), tables:
  - `crm_leads` — one row per business. stage: comment, dm, replied, number, contacted, talked, meeting, proposal, won, lost, nurture. temperature hot/warm/cold, score, pains, objections, notes, next_action, next_at, attempts, no_answer, number_at, last_contact_at, best_time, `brief` (jsonb, pre-call sheet), `followup_text` (next message suggested by Claude), reel_code, keyword, segment (barber/restaurant/cafe/salon/clinic/other).
  - `crm_events` — timeline: kind call/whatsapp/sms/dm/note/stage/meeting/system, outcome no_answer/busy/callback/talked/meeting/proposal/won/not_now/rejected/wrong_number/sent.
  - `crm_calls` — uploaded call recordings and voice notes (`audio` bytea), status uploaded → transcribing → transcribed → analyzed, `transcript`, `analysis` jsonb.
  - `crm_reels` — per reel: code, title, keyword, views, comments, likes, shares, saves.
  - `crm_templates` — WhatsApp/SMS texts with {name} {biz} {when}; `approved` = owner approved.
  - `crm_reports` — daily/weekly/insight reports shown in the app.
  - Website form leads (`public.leads`) flow into `crm_leads` automatically (trigger `crm_from_web`).
- **Transcription:** GitHub Action `.github/workflows/crm-transcribe.yml` every 10 min, faster-whisper large-v3 (fa). Needs repo secret `CRM_WORKER_KEY` (owner sets it once; first run registers its hash). Never prints audio/transcripts (repo is public).
- **Analysis and reports:** Claude scheduled tasks use the Supabase MCP (`execute_sql`, project `xuudcaqfphbudlmhibhn`).

## Shapes Claude writes
`crm_calls.analysis`:
```json
{"summary":"…","pains":["…"],"objections":["…"],"went_well":["…"],"improve":["…"],"next_step":"…","buy_signal":0-100}
```
`crm_leads.brief`:
```json
{"summary":"who + context in 1–2 lines","opener":"first sentence to say","questions":["…","…"],"objections":[{"q":"…","a":"…"}],"goal":"goal of this call"}
```
`crm_leads.followup_text`: the exact next WhatsApp/SMS text (Persian, «شما», ≤3 short lines, one question at the end).

## Sales rules (from CLAUDE.md, STATUS and the mitic-dm-closer skill)
- Persian, always «شما». Never «بدون اپ»/«بدون نصب اپ». No price in messages; price only in the meeting. No promise of SMS when someone walks past the shop. No fake scarcity beyond the owner's approved lines (limited capacity; priority to those who left their number first).
- Call goal: remind which reel/keyword they came from → 2 questions (customers per day/week; how they bring customers back today) → let them say the cost of the problem → demo link (kaj.mitic.ir barber, narenj.mitic.ir restaurant) → book a meeting/second call. Offers: barbers = custom loyalty + booking + win-back; restaurants = custom QR ordering + club + AI campaign writer.
- Never send any message to a lead yourself. Claude only writes suggestions into the CRM; the owner sends from his phone.
