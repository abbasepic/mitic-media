---
name: "reverse-engineer-competitor"
description: "Use when the user asks to fully scan, reverse engineer or copy a competitor's website, product, pricing, funnel or Instagram strategy (e.g. tornaclub.com) to rebuild it for the Iranian market."
---

# Reverse engineer a competitor (website + product + funnel)

Goal: understand exactly what a competitor built and how it sells, with evidence for every claim, then turn it into an original Iranian version for Mitic. Inspired by the REA (Reverse Engineer Anything) approach: map the target, trace each feature from the user's click to the result, record evidence, then rebuild.

Talk to the owner in Persian. Write the findings into a Docs artifact (one section per area) and give the link.

## Rules (always)
- Only public pages and public flows. Never log in with someone else's account, never bypass a paywall, login, captcha or rate limit, never scrape personal data of their customers.
- Never submit a form that sends personal data, never start a payment or trial, never contact the company. Walk interactive flows up to the final submit button and stop there.
- Do not copy their code, text, logos, images or brand. Learn the structure and rebuild it originally, in Persian, for Iran.
- Every number or claim in the report has a source (page URL, or "seen in the browser on <date> from <country>").
- Downloadable tools: only official sources. If REA (github.com/morluto/rea, npm `rea-agents`) is installed as an MCP, it may be used for deeper analysis of public front-end code; otherwise do not install unknown packages.

## Steps

1. **Map the site.** Fetch the homepage and ask for every internal link: nav, footer, language versions, anchors, sector pages, videos. Also try /sitemap.xml and /robots.txt. Make a page list.
2. **Read every page,** not a summary of the homepage. Priority: pricing, how it works, sign-up/start page, sector or use-case pages, partner/affiliate page, terms, refunds, privacy, legal notice. Legal pages reveal the real billing rules (trial, first-month offer, auto-renewal, cancellation, refund window, data retention, owner/company, payment providers).
3. **Walk interactive flows in the browser.** Configurators, quizzes, card designers, onboarding and checkout are often built in JavaScript and invisible to page fetches. Open the page in the browser, click through step by step, and after each step read the visible text (e.g. `document.querySelector('main').innerText`) to capture every question, option, default value and the final screen. Stop before any submit that sends data or money.
4. **Check geo pricing.** Open the pricing page in the browser from the user's location and compare with the default/fetched version. Note currency, tax, and which features are cut from the cheapest plan to push upgrades.
5. **Optional tech stack.** From the browser's network requests and scripts, note third-party services (payments, maps, wallet passes, analytics, messaging). Summarize; never copy code.
6. **Content machine.** Pull their Instagram reels (project `reelinfo` Action / hunt data): posting cadence and times, languages, length, top reels with views/likes/comments, the repeated hook templates, the comment-keyword CTA and what the DM promises.
7. **Rebuild the funnel** as numbered steps: reel → comment keyword → DM/lead magnet → configurator or demo → lead capture (what fields, when) → trial/first-month offer → payment → onboarding → retention (reports, monthly campaigns) → referral/partner program.
8. **Find the clever decisions** (e.g. no dashboard to cut support, show the product before asking for contact details, lead-scoring question, partner commissions) and the gaps (no testimonials, unclear trial terms).
9. **Localize for Iran** in a table: their feature → Mitic version. Known substitutions: Apple/Google Wallet → web card + SMS link; lock-screen push → service-line pattern SMS; proximity alerts → scheduled SMS; email reports → Bale/Telegram/SMS; card auto-billing → payment link + 3/12-month prepay; EU servers → Iranian hosting (Liara/Arvan); Google Maps search → Neshan/Balad or Google Maps; WhatsApp sales follow-up → WhatsApp/Bale.
10. **Price in toman** against Iranian benchmarks, keep their structure (plans, first-month offer, annual discount, setup value shown as free).
11. **Build plan:** week-by-week steps, what the owner must do himself (sign-ups, ID verification, payment gateway), what Claude builds.

## Report sections (Docs artifact)
Summary · Product (feature table) · Full site scan (pages, sectors, plan details, terms, refunds, data) · Interactive flows step by step · Instagram content machine · Funnel · Offer and pricing (by country) · Iranian version (localization + toman pricing) · Build plan · Sources.