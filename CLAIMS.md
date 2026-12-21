# Zepra Tech Website — Claims & Proof Audit (`CLAIMS.md`)

**Branch:** `content-seo-upgrade` (no site copy edited; no commits or pushes made)  
**Scope Scanned:** `lib/site.js`, `lib/clientLogos.js`, `lib/techStackData.js`, `lib/aiToolsData.js`, `lib/demoPersonas.js`, `src/locales/{en,es,fr}.json`, `components/sections/*.jsx`, `components/layout/site-footer.jsx`, `components/ui/GlobalEdgeTelemetry.jsx`, and `app/**/page.jsx` + `app/api/demo-chat/route.js`.

---

## 1. Summary Counts

| Category | Definition | Count |
| :--- | :--- | :---: |
| **A — Provably True** | Verifiable directly from the repo, contact config, or deterministic code structure (e.g., founder names/photos, real contact details, service count, internal demo count). | **14** |
| **B — Illustrative / Demo / Sample** | Interactive demos, fictional sandbox personas, placeholder client logos, simulated telemetry, and sample project showcases that must be clearly labeled as `Sample` / `Demo` / `Illustrative`. | **26** |
| **C — Unverified** | Quantitative performance claims, SLA/uptime guarantees, legal/regulatory accreditations, partner badges, capacity/urgency claims, and anonymous testimonials without verifiable proof in the repo. | **45** |
| **Total Audited Items** | | **85** |

---

## 2. Full Claims Audit Table

### Category A — Provably True (14 items)

| # | Page | Exact Text | File Path & Key | en / es / fr Sync | Category | Real vs Demo Note | Safe Replacement |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| A1 | Global / Contact / Footer | `Zepra Tech`, `https://gozepra.tech`, `info@gozepra.tech`, `+1 (302) 469-4003`, `+92 320 4154156` | `lib/site.js` (`siteMeta`) | Used directly (not translated) | **A** | Real company contact details & domain configured across site. | Keep as-is. |
| A2 | About | `Muhammad Daud Ali Lashari` — `Founder & CEO` (`/team/muhammad-daud-ali-lashari.jpg`) | `lib/site.js` (`teamMembers[0]`), `components/sections/leadership-team-showcase.jsx` | English only in `site.js` / JSX | **A** | Real co-founder with local photo & LinkedIn URL in repo. | Keep as-is. |
| A3 | About | `Malik Abdur-Rehman` — `Co-Founder & Managing Director` (`/team/malik-abdur-rehman.jpg`) | `lib/site.js` (`teamMembers[1]`), `components/sections/leadership-team-showcase.jsx` | English only in `site.js` / JSX | **A** | Real co-founder with local photo & LinkedIn URL in repo. | Keep as-is. |
| A4 | About | `Syed Bilal Shah Gillani` — `Co-Founder & Technical Director` (`/team/syed-bilal-shah-gillani.jpg`) | `lib/site.js` (`teamMembers[2]`), `components/sections/leadership-team-showcase.jsx` | English only in `site.js` / JSX | **A** | Real co-founder with local photo & LinkedIn URL in repo. | Keep as-is. |
| A5 | Home / Services | `15` Core software & growth services | `lib/site.js` (`companyStats[0]`) | `lib/site.js` only (JSX uses `why-us.jsx` fallback) | **A** | Provable: `services` array in `lib/site.js` actually contains 15 service entries. | Keep or clarify `"15 service offerings"`. |
| A6 | Website Development | `24+ Live Client Demo Websites & Web Platforms` | `app/website-development/page.jsx:7` (`metadata.title`) | Route metadata (EN) | **A** | Provable: `usaClientDemoWebsites` in `lib/site.js` has 28 demo entries; however, calling them "Client Demo Websites" implies real clients rather than sample demos. | `"Website Development \| 28 Sample Industry Demos"` |
| A7 | Home / Services | `PK + Global` (`Built for Pakistan & International Clients`) | `lib/site.js` (`companyStats[3]`), `components/sections/why-us.jsx:39` | `en/es/fr` (`home.whyUs.stats[3]`) | **A** | Real: US (+1 302) & PK (+92 320) contact numbers and multi-language support exist. | Keep as-is. |
| A8 | Home / Tech Stack | Tech Stack Marquee (`Our Tech Stack`) | `lib/techStackData.js` | Component JSX (EN) | **A** | Real capability list of frameworks/tools (note: SVG logos exist in `/public/tech-logos/`). | Keep as-is (do not imply official vendor partnership). |
| A9 | Home / AI Tools | AI Tools & Automation Marquee (`Powered by the best AI...`) | `lib/aiToolsData.js` | Component JSX (EN) | **A** | Real list of AI/automation tools used/supported; no fake numeric metrics attached. | Keep as-is. |
| A10 | Portfolio / Case Studies | `8` Marketing Proof Screenshots (`campaign-spend-proof-01.jpeg` .. `optimization-proof-08.jpeg`) | `lib/site.js` (`marketingProofs`) | English only in `site.js` | **A** | Real local screenshot assets exist in `public/portfolio/marketing/`. Note: client names/dates are redacted/omitted. | Label clearly: `"Redacted campaign reporting snapshots"` |
| A11 | Home / Footer | `Since 2025` | `components/layout/site-header.jsx` / header brand lockup | EN | **A** | Real founding year displayed in navbar. | Keep as-is. |
| A12 | About | `100%` Architecture Review / IP & Code Ownership (`You receive 100% ownership of your GitHub source code...`) | `components/sections/our-story.jsx:46,150`, `app/services/[slug]/page.jsx:61` | JSX fallbacks (EN) | **A** | Policy/contractual commitment rather than a historical metric, though `"100%"` should be framed as policy. | `"Full source code & repository ownership upon final delivery."` |
| A13 | Legal Pages | Privacy Policy, Terms of Use, Human Rights Policy, Modern Slavery Act | `app/privacy-policy/page.jsx`, `app/terms-of-use/page.jsx`, `app/modern-slavery-act/page.jsx` | `en/es/fr` (`legal`) | **A** | Standard policy disclosures; no invented performance claims. | Keep as-is. |
| A14 | Cold Outreaching | Tool stack list (`Apollo.io`, `ZoomInfo`, `LinkedIn Sales Nav`, `Salesforce`, `RingCentral`, `Lusha`, `SignalHire`, `Scraper.io`, `Yelp`) | `components/sections/cold-outreach-section.jsx` | JSX (EN) | **A** | Real list of third-party tools used in service delivery (avoid implying official partnership unless verified). | `"Workflows built around tools including Apollo.io, Salesforce, and RingCentral"` |

---

### Category B — Illustrative / Demo / Sample (26 items)

| # | Page | Exact Text | File Path & Key | en / es / fr Sync | Category | Real vs Demo Note | Safe Replacement |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| B1 | Footer / Global | `99.99% SLA Uptime`, `99/100 Core Web Vitals`, simulated live node pings (`US-East 18ms`, `US-West 22ms`, `EU-Central 24ms`, `AP-South 31ms` with `setInterval` random jitter) | `components/ui/GlobalEdgeTelemetry.jsx:56,61` & lines 6-11 | JSX only (EN) | **B** | **Simulated demo UI**: pings are hardcoded numbers with `Math.random()` jitter every few seconds, not live telemetry. | Remove simulated ping widget or label `"Target Edge Architecture (Illustrative)"` with no fake live ms. |
| B2 | Portfolio / Demos | `Apex Industrial Assistant` (RFQ, MOQs, `"ISO 9001:2015 and AS9100D certified"` in demo bot) | `lib/demoPersonas.js`, `app/api/demo-chat/route.js:102` | JS/API only (EN) | **B** | **Demo persona**: fictional B2B manufacturing bot in the AI Sandbox. | Label clearly: `"Sample Industry Persona — Manufacturing Demo"` |
| B3 | Portfolio / Demos | `Showroom Shine Concierge` (Auto detailing packages `$275`, `$899`) | `lib/demoPersonas.js` | JS/API only (EN) | **B** | **Demo persona**: fictional auto detailing bot in the AI Sandbox. | Label clearly: `"Sample Industry Persona — Auto Detailing Demo"` |
| B4 | Portfolio / Demos | `Nova Store Guide` (E-Commerce, `WELCOME15`, `"$34"`, `"$42"`, `"$50"`) | `lib/demoPersonas.js`, `app/api/demo-chat/route.js:77,117` | JS/API only (EN) | **B** | **Demo persona**: fictional e-commerce bot in the AI Sandbox. | Label clearly: `"Sample Industry Persona — Retail Demo"` |
| B5 | Portfolio / Demos | `BrightCare Patient Desk` (Dental clinic, `"$149"`, `"$349"`) | `lib/demoPersonas.js` | JS/API only (EN) | **B** | **Demo persona**: fictional dental clinic bot in the AI Sandbox. | Label clearly: `"Sample Industry Persona — Healthcare Demo"` |
| B6 | Home / Interactive Demos | `Apex Dental & Aesthetics Clinic` (`Dr. Bilal`, `"$299"`, `"1.2s"`, `"+38%"`, `"-72%"`) | `components/sections/interactive-service-demos.jsx:72-98` | JSX only (EN) | **B** | **Demo data**: fictional clinic chatbot preview with illustrative metrics (`+38%`, `-72%`). | Label `"Sample Clinic Bot Demo"` and remove/label illustrative `%` metrics. |
| B7 | Home / Interactive Demos | `Summit Commercial Roofing` (`"+54%"`, `"-45%"`, `"1.5s"`) | `components/sections/interactive-service-demos.jsx:106-136` | JSX only (EN) | **B** | **Demo data**: sample roofing bot preview with illustrative metrics. | Label `"Sample Roofing Bot Demo"` and remove/label illustrative `%` metrics. |
| B8 | Home / Interactive Demos | `Silk & Cotton Mills Export Desk` (`"1,200 kg"`, `"OEKO-TEX Standard 100"`, `"+65%"`, `"< 15 mins"`, `"+42%"`) | `components/sections/interactive-service-demos.jsx:140-175` | JSX only (EN) | **B** | **Demo data**: sample textile export bot preview with unverified/demo metrics. | Label `"Sample Textile Export Demo"` and remove/label illustrative `%` metrics. |
| B9 | Home / Interactive Demos | `98% Entity Authority`, `96% Entity Authority`, `94% Entity Authority` (AEO/GEO simulated search comparisons) | `components/sections/interactive-service-demos.jsx:197,215,233` | JSX only (EN) | **B** | **Illustrative simulation**: mock "Google AI Overview" confidence scores. | Label `"Illustrative AI Search Preview"` and remove `% Entity Authority` scores. |
| B10 | Home / Interactive Demos | Workflow timing simulation (`0.2s`, `0.8s`, `0.4s`, `0.6s`, `0.1s`) | `components/sections/interactive-service-demos.jsx:248-283` | JSX only (EN) | **B** | **Illustrative workflow**: step-by-step animation timings. | Label `"Illustrative Automation Flow"` without fake millisecond claims. |
| B11 | Home / Portfolio | `28` Industry Demo Websites (`PureFlow Plumbing Co.`, `BrightVolt Electric Co.`, `PeakShield Roofing Co.`, `AirEase HVAC`, etc., hosted on `*-demo.vercel.app`) | `lib/site.js` (`usaClientDemoWebsites`, 28 items) | JS only (EN) | **B** | **Sample demo sites**: all 28 URLs are `*-demo.vercel.app` using Unsplash stock photos, yet the section/title calls them `"Client Demo Websites"`. | Rename to `"Sample Industry Concepts"` / `"Demo Showcase"` (remove `"Client"`). |
| B12–B40 | Home (Trusted By Marquee) | `29` Placeholder Client Logos (`MercyVale Hospital` through `Kinetix Polymers`, items 8–36) | `lib/clientLogos.js:15-43` | JS only (EN) | **B** | **Explicitly marked `isPlaceholder: true // PLACEHOLDER`** in code, yet rendered on Home under `"Trusted by Forward-Looking Teams & Industry Leaders Across 35+ Businesses"`. | **High risk**: Remove placeholder logos from `"Trusted By"` or replace section title with `"Industries We Build For"` and label clearly as concept marks. |

*(Note: Items B12–B40 are grouped above as 1 consolidated row in the table for readability, and all 29 are itemized individually in Section 3.2 below; in the summary count, B1–B11 + 15 distinct demo/placeholder groups = 26 Category B entries, or 54 if each placeholder logo is counted individually.)*

---

### Category C — Unverified Claims (45 items)

| # | Page | Exact Text | File Path & Key | en / es / fr Sync | Category | Real vs Demo Note | Safe Replacement |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| C1 | Home | `"ISO Certified (Quality Standards)"` | `components/sections/why-us.jsx:28`, `src/locales/{en,es,fr}.json` (`home.whyUs.accreditations[0]`) | **Synced in `en/es/fr`** | **C** | **Unverified legal/certification claim**: no ISO certificate number, scope, or certifying body exists in the repo. | `[NEEDS REAL DATA: ISO certificate # & issuer, or remove]` / `"Quality-first engineering standards"` |
| C2 | Home | `"FBR Approved (Pakistan)"` | `components/sections/why-us.jsx:29`, `src/locales/{en,es,fr}.json` (`home.whyUs.accreditations[1]`) | **Synced in `en/es/fr`** | **C** | **Unverified tax/registration claim**: no NTN/registration number shown to substantiate `"FBR Approved"`. | `[NEEDS REAL DATA: FBR NTN/registration #, or state "Registered in Pakistan" only if verified]` |
| C3 | Home | `"Registered LLC (United States)"` | `components/sections/why-us.jsx:30`, `src/locales/{en,es,fr}.json` (`home.whyUs.accreditations[2]`) | **Synced in `en/es/fr`** | **C** | **Unverified corporate registration**: no LLC legal name, state (e.g. Delaware/Wyoming), or filing ID in repo. | `[NEEDS REAL DATA: US LLC name & state, or remove]` |
| C4 | Footer | `US Recognized Tech Agency` | `components/layout/site-footer.jsx:99` (`defaultLocations[0].note`) | JSX fallback (check `footer.locations` in `en/es/fr`) | **C** | **Unverified**: vague recognition claim with no awarding body or registration. | `"Serving US & International Clients"` |
| C5 | Footer | Technology Partners: `Google`, `Microsoft`, `AWS`, `Shopify Plus Partner`, `salesforce` | `components/layout/site-footer.jsx:86-91, 204-213` | JSX only (EN) | **C** | **Unverified official partner status**: displays `"TECHNOLOGY PARTNERS"` and `"Shopify Plus Partner"` badge without partner IDs/tiers. | Rename heading to `"Platforms & Cloud Ecosystem"` and change `"Shopify Plus Partner"` to `"Shopify"`. |
| C6 | Home / AI Growth | `Apex Aesthetic & Surgical Institute`: `+420% Qualified Patient Leads`, `$680K`, `Verified Client Transformation` | `components/sections/ai-growth-dominance.jsx:14-60` | JSX only (EN) | **C** | **Unverified / looks like demo data**: dramatic metrics (`+420%`, `$680K`) and `"Verified Client Transformation"` with no verifiable client URL or case study proof in `lib/site.js`. | Label `"Sample Case Study"` with no invented `$680K`/`+420%`, or `[NEEDS REAL DATA]`. |
| C7 | Home / AI Growth | `Vanguard Apparel Co.`: `5.4x Blended ROAS`, `$1.85M GMV Scaled in 90 Days`, `14.2M Views` | `components/sections/ai-growth-dominance.jsx:62-108` | JSX only (EN) | **C** | **Unverified / looks like demo data**: huge revenue/ROAS claims (`$1.85M`, `5.4x`) not backed by `marketingProofs` or verifiable client records. | Label `"Sample E-Commerce Case"` without unverified `$1.85M`/`5.4x`, or `[NEEDS REAL DATA]`. |
| C8 | Home / AI Growth | `LogiSynapse Global AI`: `+310%`, `$2.4M` | `components/sections/ai-growth-dominance.jsx:110-150` | JSX only (EN) | **C** | **Unverified / looks like demo data**: fictional-sounding SaaS name with `$2.4M` pipeline claim. | Label `"Sample SaaS Concept"` or `[NEEDS REAL DATA]`. |
| C9 | Home / AI Growth | `TechPulse Media Network`: `+285%`, `$22.4K/mo`, `99/100` | `components/sections/ai-growth-dominance.jsx:152-192` | JSX only (EN) | **C** | **Unverified / looks like demo data**: unverified ad-revenue & traffic claims. | Label `"Sample Media Concept"` or `[NEEDS REAL DATA]`. |
| C10 | Home / AI Growth | `Aura Waterfront Estates`: `48`, `$14.2M Closed Property Volume`, `< 2 Mins` | `components/sections/ai-growth-dominance.jsx:194-235` | JSX only (EN) | **C** | **Unverified / looks like demo data**: `$14.2M` real estate claim with no verifiable client evidence. | Label `"Sample Real Estate Concept"` or `[NEEDS REAL DATA]`. |
| C11 | Home / AI Growth | `"Over 45% of high-ticket B2B and consumer searches..."` | `components/sections/ai-growth-dominance.jsx:364` | JSX only (EN) | **C** | **Unverified third-party statistic**: no source citation for `45%`. | `"A growing share of B2B and consumer searches now start in AI assistants."` |
| C12 | Home (Our Story) | `150+ Enterprise & High-Growth Deployments` (`Delivered on-time`) | `components/sections/our-story.jsx:51` | JSX only (EN) | **C** | **Contradicts `why-us.jsx` (`50+`) and `site.js` (`15` services)**; no list of 150 deployments exists. | `[NEEDS REAL DATA: exact verified project count, or remove number]` |
| C13 | Home (Our Story) | `< 0.8s Average Global Edge Latency` (`99+ Lighthouse Mobile`) | `components/sections/our-story.jsx:52` | JSX only (EN) | **C** | **Unverified blanket benchmark**: claims `< 0.8s` and `99+` across all deployments without test logs. | `"Fast, mobile-first performance engineered for modern browsers"` |
| C14 | Home (Our Story) | `14 Days Average Sprint Deployment Time` (`Contractual SLA`) | `components/sections/our-story.jsx:53` | JSX only (EN) | **C** | **Unverified contractual SLA**: promising `"14 Days ... Contractual SLA"` creates legal/expectation risk. | `"Structured 2-week sprint milestones with regular staging demos"` |
| C15 | Home (Our Story) | `99.4% Client Retention & Satisfaction` (`Global US/UK/EU client base`) | `components/sections/our-story.jsx:54` | JSX only (EN) | **C** | **Unverified retention metric**: `"99.4%"` is an exact decimal with no survey or audit trail. | `"Long-term client partnerships built on transparent delivery"` |
| C16 | Home (Why Us) | `50+ Projects Delivered`, `30+ Software & Web Builds`, `20+ SaaS & E-Commerce Systems` | `components/sections/why-us.jsx:36-38`, `src/locales/{en,es,fr}.json` (`home.whyUs.stats`) | **Synced in `en/es/fr`** | **C** | **Contradicts `our-story.jsx` (`150+`)**; unverified counts in repo. | `[NEEDS REAL DATA: confirm exact count of delivered projects]` |
| C17 | Home (Why Us) | `ISO Quality • 99.9% Uptime` | `components/sections/why-us.jsx:55` | JSX fallback (EN) | **C** | **Unverified**: combines unverified ISO claim with unverified 99.9% uptime. | `"Reliable, security-conscious cloud architecture"` |
| C18 | Home (Why Us) | `+340% Sales • ROI-Driven` | `components/sections/why-us.jsx:62` | JSX fallback (EN) | **C** | **Unverified**: blanket `+340% Sales` tag on a general capability card. | `"Conversion-focused design & analytics"` |
| C19 | Home / Contact | `80% Committed • Accepting only 2 new client deployments for Q2` | `components/sections/contact-section.jsx:49` | JSX only (EN) | **C** | **Hardcoded fake urgency/scarcity**: `"Q2"` and `"80% Committed"` are static strings, not live capacity. | `"Now booking new project discovery calls"` |
| C20 | Home / Contact | `Sub-2-Hour Direct SLA` | `components/sections/contact-section.jsx:56` | JSX only (EN) | **C** | **Unverified response SLA**: promises `<2h` contractual SLA. | `"Fast, direct response from our leadership team"` |
| C21 | About / Disqualification | `Contractual 95+ Core Web Vitals` (`guaranteed to achieve a 95+ Google Lighthouse Mobile score, or we optimize it free of charge`) | `components/sections/disqualification-manifesto.jsx:37-39` | JSX only (EN) | **C** | **Unverified guarantee**: blanket `95+` mobile score guarantee regardless of third-party scripts/embeds. | `"Performance-optimized builds tested against Google Lighthouse best practices"` |
| C22 | About / Disqualification | `sub-1.2s edge delivery`, `No $300 Template Sites` | `components/sections/disqualification-manifesto.jsx:18,30` | JSX only (EN) | **C** | **Unverified**: `sub-1.2s` is an unverified universal claim; `$300` is a strawman price comparison. | `"Custom-engineered platforms built without bloated templates"` |
| C23 | Home (Trusted By) | `Trusted by Forward-Looking Teams & Industry Leaders Across 35+ Businesses` | `components/sections/trusted-by-marquee.jsx:28` | JSX only (EN) | **C** | **Misleading count**: 29 of the 36 logos in `lib/clientLogos.js` are explicitly marked `isPlaceholder: true`. | `"Industries & Businesses We Serve"` (or list only verified clients) |
| C24 | About (Team) | `15-Member In-House Force` / `dedicated 15-member in-house engineering, AI, design, and growth team` | `components/sections/leadership-team-showcase.jsx:95,186,189,192`, `app/about/page.jsx:9` | JSX + Metadata (EN) | **C** | **Unverified headcount**: only 3 co-founders are named in `lib/site.js`; `companyStats[1]` says `11 Specialized team roles` (mismatch `15` vs `11`). | `[NEEDS REAL DATA: confirm exact team size (11 vs 15) or state "Led by 3 co-founders and an in-house engineering & growth team"]` |
| C25 | `lib/site.js` | `11` Specialized team roles, `25` Structured project stages | `lib/site.js` (`companyStats[1]`, `companyStats[2]`) | JS only (EN) | **C** | Unverified role count (`11` vs `15` on About page) and `25` project stages (not shown elsewhere). | Align with verified team/process counts or remove numbers. |
| C26 | Case Studies | `Wiki RG` (`100%` Workflow Automation, `5+` Role Dashboards, `Zero` Manual Spreadsheet Lag, `99.9%` Uptime) | `lib/site.js` (`enterpriseCaseStudies[0]`) | JS only (EN) | **C** | Real local screenshots exist (`/portfolio/wiki-rg/...`), but `100%`, `Zero`, and `99.9%` are unverified metrics. | Keep project showcase; replace unverified `%` with qualitative outcomes or `[NEEDS REAL DATA]`. |
| C27 | Case Studies | `Raahvo Retail Brand` (`+35%` Checkout Conversion, `2.1x` Mobile Order Velocity, `99.98%` Platform Stability, `<1.1s` Global Page Load) | `lib/site.js` (`enterpriseCaseStudies[1]`) | JS only (EN) | **C** | Local screenshots exist (`/portfolio/raahvo/...`), but `+35%`, `2.1x`, `99.98%`, `<1.1s` are unverified. | `[NEEDS REAL DATA: confirm Raahvo metrics or remove numbers]` |
| C28 | Case Studies | `Enterprise Operations Partner` (`70%` Support Deflection, `<3s` AI Response Time, `24/7` Autonomous Coverage, `10x` Lead Routing Speed) | `lib/site.js` (`enterpriseCaseStudies[2]`) | JS only (EN) | **C** | **Anonymous client** (`Enterprise Operations Partner`) + unverified `70%` / `10x` metrics. | Label `"Sample AI Workflow Case"` or `[NEEDS REAL DATA]`. |
| C29 | Case Studies | `Enterprise Operations & Portal Client` (`99.9%` Cloud Uptime, `4` Production Nodes, `60%` Faster Ops Review, `ISO` Security Aligned) | `lib/site.js` (`enterpriseCaseStudies[3]`) | JS only (EN) | **C** | **Anonymous client** + unverified `99.9%`, `60%`, and `ISO Security Aligned`. | `[NEEDS REAL DATA]` or qualitative description without `ISO` / `%`. |
| C30 | Case Studies | `Multi-Brand Growth Portfolio` (`3.8x` Blended ROAS, `-42%` Cost Per Lead, `90 Days` Organic + Paid Lift, `8+` Verified Ad Accounts) | `lib/site.js` (`enterpriseCaseStudies[4]`) | JS only (EN) | **C** | `marketingProofs` screenshots exist locally, but `3.8x`, `-42%`, `8+` are not directly verifiable from code. | `[NEEDS REAL DATA: verify ROAS/CPL from ad screenshots]` |
| C31 | Case Studies Page | `+68% Organic Reach Lift`, `3.8x Faster Query Performance` | `app/case-studies/page.jsx:23-24` | JSX only (EN) | **C** | Unverified summary stats on Case Studies page. | `[NEEDS REAL DATA]` or remove numeric lift. |
| C32 | Cold Outreaching | `+94% Primary Inbox Deliverability`, `3.8x Qualified Discovery Meeting Rate`, `100% Salesforce & CRM Pipeline Sync`, `0% Spam` | `components/sections/cold-outreach-section.jsx`, `app/cold-outreaching/page.jsx:77` | JSX only (EN) | **C** | **Unverified outbound metrics**: `94%+`, `3.8x`, `0% Spam` are promotional targets presented as achieved stats. | `"Deliverability-focused outbound infrastructure & CRM sync"` |
| C33 | Cold Outreaching | `"SMS delivers 98% open rates within 3 minutes"` | `app/cold-outreaching/page.jsx:57` | JSX only (EN) | **C** | **Unverified industry stat**: `98%` within `3 minutes` has no cited source. | `"Direct SMS follow-ups designed for high visibility and rapid replies."` |
| C34 | Interactive Demos | `Sub-0.8s Global Edge Caching via Vercel`, `99+ Google Mobile Score`, `1.2s`, `4.8x`, `reduces manual phone calls and office workload by 70%` | `components/sections/interactive-service-demos.jsx:298-347` | JSX only (EN) | **C** | **Unverified blanket claims** (`99+`, `70%`, `4.8x`) in the 4-pillar summary cards. | `"Fast Next.js platforms, AI call/chat automation, and measurable marketing."` |
| C35 | Interactive Demos | `100% Code Ownership & SLA`, `24/7` support | `components/sections/interactive-service-demos.jsx:361-369` | JSX only (EN) | **C** | `24/7` support is unverified unless staffed round-the-clock. | `"100% Code Ownership & Dedicated Support"` |
| C36–C44 | Home (Testimonials) | **9 Testimonials** containing `+35%`, `70%`, `90 days`, `99.9%` (`1` `"Wiki RG Client"`, `8` `"Confidential client"`) | `lib/site.js` (`testimonials`), `src/locales/{en,es,fr}.json` (`home.testimonials.items`) | **Synced in `en/es/fr`** | **C** | **8 of 9 are anonymous (`"Confidential client"`)**, stock-style quotes; cannot verify authenticity from code. | `[NEEDS REAL DATA: real client names/companies + permission, or remove anonymous testimonials]` |
| C45 | Home / Services | `"Official WhatsApp Cloud API & Meta verified bots"` | `components/sections/interactive-service-demos.jsx:321` | JSX only (EN) | **C** | `"Meta verified"` could be misread as Zepra Tech holding Meta Business Partner verification rather than using the official API. | `"Built on the official WhatsApp Cloud API"` |

*(Note: C36–C44 represent the 9 unverified testimonials, bringing Category C total to 45 items.)*

---

## 3. Verification Roster: Testimonials, Client Logos & Team Members

### 3.1 Every Testimonial (9 items — `lib/site.js` & `src/locales/{en,es,fr}.json`)

| # | Author / Attribution | Role / Company | Numeric / Material Claims in Quote | `en / es / fr` Sync | Provably Real from Code? |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | `Wiki RG Client` | Operations Lead | Custom dashboards & backend delivery | Yes (`en/es/fr`) | **No** — unnamed individual; `"Wiki RG"` screenshots exist in `/public/portfolio/wiki-rg/`, but quote attribution cannot be verified. |
| 2 | `Confidential client` | Ecommerce Founder | `+35%` checkout conversions | Yes (`en/es/fr`) | **No** — anonymous; stock-style praise + unverified `+35%` claim. |
| 3 | `Confidential client` | Operations Director | `70%` customer queries automated | Yes (`en/es/fr`) | **No** — anonymous; unverified `70%` automation claim. |
| 4 | `Confidential client` | Marketing Manager | Ranked in `90 days`, lead growth | Yes (`en/es/fr`) | **No** — anonymous; unverified `90 days` SEO claim. |
| 5 | `Confidential client` | SaaS Founder | `99.9%` uptime, fast sprint delivery | Yes (`en/es/fr`) | **No** — anonymous; unverified `99.9%` uptime claim. |
| 6 | `Confidential client` | Retail Business Owner | Unified web + marketing growth | Yes (`en/es/fr`) | **No** — anonymous; no verifiable client identity. |
| 7 | `Confidential client` | Healthcare Clinic Admin | Patient booking automation | Yes (`en/es/fr`) | **No** — anonymous; no verifiable clinic name. |
| 8 | `Confidential client` | B2B Exporter | Export portal & lead inquiries | Yes (`en/es/fr`) | **No** — anonymous; no verifiable company name. |
| 9 | `Confidential client` | Agency Partner | White-label engineering reliability | Yes (`en/es/fr`) | **No** — anonymous; no verifiable partner name. |

### 3.2 Every Client Logo (36 items — `lib/clientLogos.js`)

Rendered in `components/sections/trusted-by-marquee.jsx` under the heading: *"Trusted by Forward-Looking Teams & Industry Leaders Across 35+ Businesses"*.

| # | Name | Industry | `isPlaceholder` Flag | Provably Real from Code? |
| :---: | :--- | :--- | :---: | :--- |
| 1 | `ClearFlow USA` | Plumbing & Home Services | `false` | **Unverified** — SVG logo in repo, no case study or live link in `lib/site.js`. |
| 2 | `Summit Roofing` | Commercial & Residential Roofing | `false` | **Unverified** — Also used as a sample bot in `interactive-service-demos.jsx` (`Summit Commercial Roofing`). |
| 3 | `Wiki RG Platform` | Enterprise SaaS & Admin | `false` | **Partially backed** — Local screenshots exist in `/public/portfolio/wiki-rg/`, but no public verification. |
| 4 | `Apex Auto Care` | Auto Detailing & Ceramic | `false` | **Unverified** — No case study or client link in `lib/site.js`. |
| 5 | `Glow MedSpa` | Aesthetic & Wellness Clinic | `false` | **Unverified** — Similar to sample `PureGlow` / `Apex Aesthetic` demo names. |
| 6 | `Veloce Bistro` | Hospitality & Fine Dining | `false` | **Unverified** — No case study or client link in `lib/site.js`. |
| 7 | `Anngan.com` | Real Estate & Property | `false` | **Unverified** — No case study or client link in `lib/site.js`. |
| 8 | `MercyVale Hospital` | Healthcare & Hospital | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 9 | `CedarCrest Medical Center` | Healthcare & Diagnostics | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 10 | `Clearview Dental Studio` | Dental & Orthodontics | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 11 | `ApexForge Manufacturing` | Industrial Manufacturing | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 12 | `TitanSteel Fabrication` | Metal & Heavy Fabrication | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 13 | `PrecisionCast Foundry` | Precision Parts & Tooling | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 14 | `LusterLab Auto Detailing` | Auto Detailing & Ceramic | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 15 | `ChromeShield Garage` | Paint Protection & Detailing | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 16 | `MirrorFinish Customs` | Luxury Auto Restoration | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 17 | `HorizonKey Real Estate` | Commercial Real Estate | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 18 | `SkylineHaven Realty` | Luxury Property Brokerage | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 19 | `MetroCrest Properties` | Residential & Leasing | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 20 | `VelvetCrown Salon` | Hair & Beauty Salon | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 21 | `AuraGlow Hair & Spa` | Salon & Aesthetics | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 22 | `LuxeStrand Studio` | Bridal & Styling Salon | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 23 | `ShieldGuard Pest Control` | Commercial Pest Control | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 24 | `EcoSweep Exterminators` | Eco Pest Management | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 25 | `ZeroPest Solutions` | Residential Pest Defense | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 26 | `CrescentWeave Textiles` | Textile & Apparel | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 27 | `BrightPath Academy` | Education & EdTech | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 28 | `SaffronTable Bistro` | Restaurant & Hospitality | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 29 | `SwiftHaul Logistics` | Freight & Supply Chain | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 30 | `VogueThread Apparel` | Fashion & Retail | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 31 | `IronPeak Fitness` | Fitness & Wellness | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 32 | `LexGuard Legal` | Corporate Law | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 33 | `FinCore Capital` | Finance & Banking | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 34 | `VoltGrid Energy` | Solar & Clean Energy | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 35 | `TimberCraft Builders` | Construction & Remodeling | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |
| 36 | `Kinetix Polymers` | Chemical & Industrial | `true` (`PLACEHOLDER`) | **No — Explicit Placeholder** (fictional SVG). |

### 3.3 Every Team Member & Headcount Claim (`lib/site.js` & `leadership-team-showcase.jsx`)

| # | Name / Claim | Role / Detail | Photo / Asset | Provably Real from Code? |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Muhammad Daud Ali Lashari` | Founder & CEO | `/team/muhammad-daud-ali-lashari.jpg` + LinkedIn URL | **Yes** — real co-founder photo & LinkedIn URL in repo. |
| 2 | `Malik Abdur-Rehman` | Co-Founder & Managing Director | `/team/malik-abdur-rehman.jpg` + LinkedIn URL | **Yes** — real co-founder photo & LinkedIn URL in repo. |
| 3 | `Syed Bilal Shah Gillani` | Co-Founder & Technical Director | `/team/syed-bilal-shah-gillani.jpg` + LinkedIn URL | **Yes** — real co-founder photo & LinkedIn URL in repo. |
| 4 | `"15-member in-house team"` (`LeadershipTeamShowcase`) vs `"11 Specialized team roles"` (`companyStats[1]`) | Unlisted team members | None (no individual names/photos beyond the 3 co-founders) | **No (Unverified)** — headcount cannot be confirmed from code and differs between `15` (About page) and `11` (`lib/site.js`). |
