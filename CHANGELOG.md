# Changelog — V2 Labs Global Technical SEO & Conversion Remediation

All technical SEO, performance, structured data, crawl hygiene, AI discoverability, and conversion tracking work completed across 7 per-task commits on `main`.

---

## Summary of Commits

1. **`3e54514`** — `seo(contact): use state-based plan prefill, canonicalize /contact, noindex query params, and disallow /contact?*` (Task 1)
2. **`c3cbe86`** — `perf(seo): externalize SVGs to sprite, remove duplicate markup, slim head JSON-LD, and SSR static sections` (Task 2)
3. **`5a7beb3`** — `seo(task-3): expand content depth and lift text-to-HTML ratio above 10%` (Task 3)
4. **`a59d116`** — `seo(task-4): tighten titles/descriptions and sync Rich Results JSON-LD schemas` (Task 4)
5. **`ab07460`** — `seo(task-5): enforce canonical www host 301s, clean sitemap.xml, and fix internal redirect links` (Task 5)
6. **`ac9b50a`** — `seo(task-6): add public/llms.txt and allow reputable AI crawlers in robots.txt` (Task 6)
7. **`313c6e8`** — `feat(task-7): wire GA4 conversion events and add WhatsApp CTAs across service and pricing pages` (Task 7)

---

## Files Changed & Rationale

### Task 1: Contact URL Deduplication & Canonicalization (`3e54514`)
- `src/lib/plan-presets.ts` *(added)*: Added validated `PLAN_PRESETS` lookup and `sessionStorage` state helpers (`saveSelectedPlan`, `consumeSelectedPlan`, `resolvePlanPreset`) replacing verbose `?subject=...&message=...` query strings.
- `src/lib/site-data.ts` *(modified)*: Added `slug` keys (`web-starter`, `web-business`, `web-premium`, `brand-starter`, `brand-growth`, `brand-custom`, `ecom-starter`, `ecom-growth`, `ecom-enterprise`, `erp-essential`, `erp-pro`, `erp-enterprise`) to all pricing plans.
- `src/components/PricingTiersGrid.tsx` *(modified)*: Updated tier CTA `<Link>`s to point cleanly to `/contact` and persist the selected plan slug via `saveSelectedPlan(plan.slug)`.
- `src/components/ProjectInquiryForm.tsx` *(modified)*: Prefills service selection, inquiry description, and subject via `initialPlan` prop or `sessionStorage`, displaying a selected-plan banner.
- `src/lib/seo.ts` *(modified)*: Added `noIndex?: boolean` option to `buildPageMetadata`.
- `src/app/contact/page.tsx` & `src/app/contact/layout.tsx` *(modified)*: Converted `/contact` to dynamic Server Component `generateMetadata` emitting `canonical: https://www.v2labsglobal.com/contact` always, plus `noindex, follow` whenever any query parameter is present; cleared conflicting static metadata from `contact/layout.tsx`.
- `src/app/robots.ts` *(modified)*: Added `Disallow: /contact?*`.

### Task 2: HTML Bloat Reduction (`c3cbe86`)
- `public/icons/sprite.svg` *(added)* & `src/components/SpriteIcon.tsx` *(added)*: Extracted repeated inline `<svg>` and `lucide-react` icons into a single reusable external SVG sprite.
- `src/components/ErpCrmLiveFeed.tsx` *(added)*: Extracted interactive telemetry widget from `/services/erp-crm` so static page sections render without duplicating interactive bundle DOM.
- `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/ServiceDetailTemplate.tsx`, `src/components/PricingTiersGrid.tsx`, `src/components/ProjectInquiryForm.tsx`, `src/components/ClientTestimonials.tsx`, `src/components/RelatedServiceLinks.tsx`, `src/components/ServicesFanCarousel.tsx`, `src/components/HomeClientWidgets.tsx` *(modified)*: Replaced inline SVG paths and icon bloat with `<SpriteIcon />` and semantic text indicators (`✓`, `★`); removed duplicate mobile/desktop DOM and duplicate marquee pass.
- `src/components/WhyChooseUsSection.tsx` *(modified)*: Consolidated duplicate mobile/desktop blocks into a single responsive CSS layout.
- `src/components/FaqSection.tsx` *(modified)*: Replaced JS-toggled accordions with plain SSR HTML `<details><summary>` blocks.
- `src/lib/seo.ts` & `src/app/layout.tsx` *(modified)*: Removed meta keyword dumps and oversized `areaServed`/`hasOfferCatalog` head JSON bloat.
- `src/app/page.tsx`, `src/app/contact/page.tsx`, `src/app/plans/PlansClient.tsx`, `src/app/services/erp-crm/page.tsx`, `src/app/services/web-platform/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/blog/category/[slug]/page.tsx`, `src/app/blog/[categorySlug]/[postSlug]/page.tsx` *(modified)*: Slimmed client/server serialization payloads and removed redundant wrapper markup.

### Task 3: Content Depth & Text-to-HTML Ratio >= 10% (`5a7beb3`)
- `src/app/globals.css` *(modified)*: Added compact semantic CSS utilities (`.v2-card`, `.v2-card-sm`, `.v2-pill`, `.v2-footer-list`) cutting repeated class attribute byte overhead across rendered HTML.
- `src/components/HomeView.tsx`, `src/components/ContactView.tsx`, `src/components/CaseStudyView.tsx`, `src/components/BlogCategoryView.tsx`, `src/components/BlogPostView.tsx` *(added)*: Dedicated lightweight view shells keeping full SSR/SSG text in `<body>` while eliminating heavy Next.js `__next_f` payload duplication.
- `src/components/BlogCard.tsx`, `src/app/blog/category/[slug]/page.tsx`, `src/app/blog/[categorySlug]/[postSlug]/page.tsx` *(modified)*: Projected list/related post items to summary fields (`BlogCardPost`) without passing full HTML bodies across RSC boundaries; expanded category editorial intro & Q&A depth.
- `src/components/ServiceDetailTemplate.tsx` & `src/app/services/{erp-development,website-development,shopify-development,web-platform,erp-crm}/page.tsx` *(modified)*: Added structured sections (`Who It's For`, `Transparent Pricing Logic`, `Verification & Benchmarks` with `[CLIENT RESULT]` placeholders, `Delivery Process`, `Production Tech Stack`, and 6 plain-HTML FAQs).
- `src/app/plans/PlansClient.tsx` & `src/app/plans/[category]/page.tsx` *(modified)*: Added buyer-fit guide, fixed one-time pricing explanation, architecture comparison, and 6 plain-HTML FAQs.
- `src/lib/blog-data.ts` & `src/lib/site-data.ts` *(modified)*: Expanded editorial depth for `/blog/erp-crm/custom-erp-vs-saas-scaling` and category intros (`[CLIENT RESULT]` placeholders preserved where client metrics are pending).

### Task 4: Metadata & Structured Data Validation (`a59d116`)
- `src/lib/seo.ts` & `src/app/layout.tsx` *(modified)*: Removed hardcoded Google verification placeholder fallback; added `buildServiceJsonLd`; fixed `LocalBusiness` (`parentOrganization` instead of `provider`) and ISO country codes (`IN`, `US`, `GB`, `AE`); kept rendered `<title>` tags under 60 characters cleanly via `buildPageMetadata`.
- `src/lib/blog-data.ts` & `src/lib/project-data.ts` *(modified)*: Set unique `<title>` (`<= 59` rendered chars) and meta descriptions (`<= 151` chars) with primary keywords and benefits across all 9 blog posts and 5 case studies.
- `src/app/{about,careers,work,plans,locations/bhayandar,locations/mira-bhayandar}/layout.tsx` & `src/app/plans/[category]/page.tsx` *(modified)*: Shortened titles under 60 characters and meta descriptions under 155 characters.
- `src/app/services/{web-development,website-development,erp-development,erp-crm,web-platform,ai-automation,crm-development,custom-software-development,digital-marketing,ecommerce-development,saas-development,saas-product,seo-services,shopify-development,ui-ux-brand,video-motion,wordpress-development,web-development/custom-website,web-development/ecommerce,web-development/shopify,web-development/wordpress}/layout.tsx` *(modified)*: Added `Service` JSON-LD across all service pages, synced `FAQPage` schema strictly with visible on-page FAQs, and standardized titles/descriptions under length limits.

### Task 5: Crawl & Index Hygiene (`ab07460`)
- `next.config.ts` *(modified)*: Added HTTP `301` canonical host redirects (`v2labsglobal.com` and `http://www.v2labsglobal.com` -> `https://www.v2labsglobal.com/:path*`), removed `/plan -> /plans -> /plans/web-development` redirect chain, and added single-hop `301` redirects from `/plans` -> `/plans/web-development`, `/locations/mira-road` -> `/locations/mira-bhayandar`, and consolidated duplicate service aliases (`/services/web-platform`, `/services/web-development/custom-website`, `/services/shopify-development`, `/services/wordpress-development`, `/services/ecommerce-development`).
- `src/lib/seo.ts` & `src/app/sitemap.ts` *(modified)*: Removed redirected/duplicate URLs from `publicRoutes` and `sitemap.ts`; included `/work/[slug]` case study URLs so `sitemap.xml` outputs strictly 200-status, canonical, indexable URLs (50 URLs total).
- `src/components/{Navbar,Footer,HomeView,HomeClientWidgets,ServicesFanCarousel,ServiceDetailTemplate,RelatedServiceLinks,BlogCategoryView,BlogPostView}.tsx`, `src/app/{page,services/web-platform/page,services/web-platform/layout,locations/bhayandar/page,locations/mira-bhayandar/page}.tsx`, `src/lib/{site-data,project-data,blog-data}.ts` *(modified)*: Updated internal links and JSON-LD `url`s to point directly to final canonical 200 URLs without triggering 301/307 redirects.

### Task 6: AI Discoverability (`ac9b50a`)
- `public/llms.txt` *(added)*: Added structured agency overview, verified Mumbai HQ/contact details, INR starting pricing, service catalog, case studies, guides, and Q&A blocks.
- `src/app/robots.ts` *(modified)*: Explicitly allowed `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended` while preserving `Disallow: /api/`, `/og`, `/contact?*` and `Sitemap: https://www.v2labsglobal.com/sitemap.xml`.

### Task 7: Conversion & Engagement Tracking (`313c6e8`)
- `src/lib/analytics.ts` *(added)*: Added `trackEvent()` helper dispatching `form_submit`, `whatsapp_click`, `phone_click`, and `cta_click` to `window.dataLayer` (for GTM -> GA4) and `window.gtag`.
- `src/components/WhatsAppButton.tsx` *(added)*: Created reusable WhatsApp click-to-chat CTA button wired with `whatsapp_click` tracking.
- `src/components/{ProjectInquiryForm,PricingTiersGrid,ServiceDetailTemplate,HomeView,ContactView,Footer}.tsx`, `src/app/plans/PlansClient.tsx`, and `src/app/services/{web-platform,erp-crm,digital-marketing,ai-automation,saas-product,ui-ux-brand,video-motion}/page.tsx` *(modified)*: Wired `form_submit` (including `plan`), `whatsapp_click`, `phone_click`, and `cta_click` events and ensured prominent WhatsApp click-to-chat buttons appear across service and pricing pages.
