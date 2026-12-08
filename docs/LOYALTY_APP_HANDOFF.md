# Mitic loyalty app — handoff (8 Dec 2026)

## 1. Where we are
- **Validation:** reels about the loyalty card brought 550+ phone leads (mostly barbers from the «صندلی» reel; ~16 restaurants from the «منو» reel; 2 restaurants called asking for a smart-menu system). Cafe reel (r09, comment keyword «کارت») published 7 Dec.
- **Positioning decided:** be "Torna Club for Iran" (startup, monthly subscription), not a custom AI agency. Restaurants that want more get the same platform + a menu module as paid pilots.
- **Current phase:** collect leads + presell. No public prices. Waitlist message: «پلتفرم میتیک به‌زودی باز میشه و اولویت با کسانیه که زودتر شماره‌شون رو ثبت کردن».
- **Not built yet:** the actual product (customer card, staff stamp station, automations). Database schema started (see §4).

## 2. Product spec (MVP)
Customer side (web, opened from a QR on the counter; no app store):
1. Scan counter QR → page with the shop's name/colour → enter name + mobile (+ optional birthday, separate marketing-SMS consent tick).
2. 4-digit SMS code to verify the number.
3. Card created, **first stamp given immediately** (welcome reward). Card link is sent by SMS; customer can "Add to Home Screen".

Staff side (stamp station = shop's phone/tablet, web page):
- Each staff member logs in with their own 4-digit PIN; every stamp/redeem is logged with who did it.
- Find customer by scanning the card QR **or** by the last 4 digits of their phone (customer doesn't need to open the card every visit — key for Iran).
- Stamp (≈5 s). Anti-fraud: one stamp per customer per N hours (default 3) unless override. Redeem reward also needs staff PIN.
- **Only staff stamp.** Customers never stamp themselves (same as Torna).

Automations (SMS through an Iranian SMS panel, service/pattern line):
- «دلمون تنگ شده»: customer hasn't come for longer than usual (default 14–21 days) → win-back SMS (+ optional gift stamp).
- «یه مهر تا جایزه» and «جایزه‌تون آماده‌ست».
- Birthday SMS.
- Optional: slow-hours offer to customers who usually come on that day.
- Not doing: location-based "you walked past" SMS — only via MCI LBS broadcast (min 1–5k SMS, 500 m–2 km radius, 3-day lead time, no delivery report, goes to strangers) → not economical.

Owner side: no dashboard in v1. Weekly report on Saturday via Telegram/Bale/SMS: new customers, returning, at-risk, stamps per staff.

Programs: stamps (v1). Points and cashback later (Torna offers all three).

## 3. Iran localization (vs Torna)
Apple/Google Wallet → web card + SMS link · lock-screen push → service-line SMS · email report → Bale/Telegram · card auto-billing → payment link + 3/6/12-month prepay · EU servers → Supabase/Vercel now, move to Liara later · Google reviews → Google + Neshan/Balad.

## 4. Infra (no secrets here)
- GitHub: `abbasepic/mitic-media` (this repo). Site in `site/`, reels in `remotion/`, CRM page in `crm/`.
- Supabase project `mitic-leads`, id `xuudcaqfphbudlmhibhn`, eu-central-1.
  - `public.leads` — website waitlist/designer leads + 26 DM leads (anon insert-only via RLS).
  - Schema `loyalty` (created 7 Dec, migration `loyalty_core_schema`; RLS on, no policies, not exposed): `shops, staff, staff_sessions, login_attempts, customers, visits, otps, sms_outbox`.
  - **TODO:** security-definer RPCs in `public` for anon: `shop_public, request_otp, join_shop, get_card, staff_login, staff_find, staff_stamp, staff_redeem`; internal (revoked from anon): `queue_automations, weekly_report`; pg_cron daily job. `shops.dev_mode=true` returns the OTP on screen until an SMS panel is connected.
- Vercel project `mitic-club` (prj_3XeI8VnINYpIBEvUYpVGzrFHzRWh, team team_AAbxT8Brf7ojrKCvS3geO1uc), deployed from this repo with root `site/`. Live: https://mitic-club.vercel.app (waitlist site, Torna-style design, Mitic violet #4B2BD6 + saffron #F5A400, Vazirmatn).
- Domain `mitic.ir` bought, waiting for IRNIC approval; then point DNS to the app.
- Leads CRM: claude.ai artifact «قیف فروش میتیک» (≈500 DM leads at stage `contact`, imported from the Instagram data export). The automatic DM replier is called «وردست» (owner's tool; we don't have its settings).
- SMS panel: not chosen yet (candidates: Kavenegar, Melipayamak). Owner must sign up and verify; keep the API key as a secret, never in code.

## 5. Next steps
1. Finish the RPCs + pg_cron (from §4), with tests.
2. Build `site/join.html`, `site/c.html` (card), `site/station.html` (staff) on the same design tokens (`site/assets/site.css`).
3. Seed one pilot shop (a barber from the leads), print the counter QR, test end to end on a real phone.
4. Connect SMS panel (OTP + automations) once the owner has an account.
5. Founding-member presell: first 100 shops, 3-month prepay with refund guarantee; target ≥10 paid in 7 days to confirm the startup path.
6. Restaurant package (menu + loyalty) as paid pilots for the 2 restaurants that called.
