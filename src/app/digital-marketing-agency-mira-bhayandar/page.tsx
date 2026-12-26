import Link from "next/link";
import AlternatingText from "@/components/AlternatingText";
import FaqSection from "@/components/FaqSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle2 } from "lucide-react";

const GROWTH_SERVICES = [
  {
    title: "Local SEO & Google Maps Ranking",
    desc: "Optimize your Google Business Profile, Mira Road & Bhayandar local citations, LocalBusiness schema, and high-intent search keywords so nearby customers find you first.",
    href: "/services/seo-services",
    linkLabel: "Explore SEO Services",
  },
  {
    title: "Google Ads & Meta Ads Campaigns",
    desc: "High-ROI Search, Instagram, and Facebook lead generation with conversion tracking, audience targeting, negative keyword filtering, and dedicated landing pages.",
    href: "/services/digital-marketing",
    linkLabel: "Explore Performance Ads",
  },
  {
    title: "Social Media, Reels & Brand Identity",
    desc: "Cohesive brand guidelines, social post packs, story covers, and promotional reels engineered to build trust and drive inquiries across Instagram and LinkedIn.",
    href: "/plans/branding",
    linkLabel: "Branding Plans from ₹9,999",
  },
  {
    title: "Websites That Rank & Convert",
    desc: "Sub-second Next.js, WordPress, and custom business websites built for mobile speed, Core Web Vitals, and WhatsApp lead capture—without agency lock-in.",
    href: "/plans/web-development",
    linkLabel: "Website Plans from ₹2,999",
  },
  {
    title: "Shopify & E-Commerce Growth",
    desc: "Conversion-ready Shopify 2.0 and WooCommerce stores with UPI/Razorpay checkout, Shiprocket shipping, GST invoicing, and product SEO.",
    href: "/plans/ecommerce",
    linkLabel: "Store Plans from ₹4,999",
  },
  {
    title: "WhatsApp, CRM & AI Lead Automation",
    desc: "Never miss a local inquiry. Automate 24/7 WhatsApp lead qualification, CRM pipeline follow-ups, and instant quote notifications for your sales team.",
    href: "/services/ai-automation",
    linkLabel: "Explore AI & CRM Automation",
  },
] as const;

const STARTING_PACKAGES = [
  {
    name: "Starter Website",
    price: "₹2,999",
    note: "one-time",
    desc: "Mobile-first landing page or 3-page site with WhatsApp quick chat, SSL, and lead alerts.",
    href: "/plans/web-development",
  },
  {
    name: "Business Website + SEO",
    price: "₹7,999",
    note: "one-time",
    desc: "Up to 7 custom pages, SEO-ready architecture, Google Analytics setup, and speed tuning.",
    href: "/plans/web-development",
  },
  {
    name: "Branding & Social Launch",
    price: "₹9,999",
    note: "one-time",
    desc: "Logo, brand guidelines, 5 social posts, 2 banners, and a 30-second promo video reel.",
    href: "/plans/branding",
  },
  {
    name: "E-Commerce Starter Store",
    price: "₹4,999",
    note: "one-time",
    desc: "Shopify or WooCommerce store setup with UPI/Razorpay payments and mobile checkout.",
    href: "/plans/ecommerce",
  },
] as const;

const LOCAL_AREAS = [
  "Mira Road East & West",
  "Bhayandar East & West",
  "Kashimira & Western Express Hwy",
  "Shanti Park & Beverly Park",
  "Golden Nest & Indralok",
  "Navghar & Jesal Park",
  "Kanakia & Pleasant Park",
  "Dahisar, Borivali & Thane",
] as const;

const FAQS = [
  {
    question: "Which is the best digital marketing agency in Mira Road and Bhayandar?",
    answer:
      "V2 Labs Global is a Mira Bhayandar-based digital marketing, SEO, and web engineering agency serving businesses across Mira Road, Bhayandar East & West, Kashimira, and Mumbai. We combine Local SEO, Google Maps optimization, Google & Meta Ads, social media creatives, and custom Next.js or WordPress websites.",
  },
  {
    question: "What digital marketing services do you provide in Mira Road & Bhayandar?",
    answer:
      "We offer Local SEO and Google Business Profile (Google Maps) optimization, technical SEO, Google Ads and Meta (Instagram & Facebook) lead generation, social media marketing & promo reels, custom website and Shopify store development, and WhatsApp/CRM lead automation.",
  },
  {
    question: "How much do website and digital marketing plans cost at V2 Labs Global?",
    answer:
      "Our transparent one-time packages start at ₹2,999 for a Starter Website, ₹4,999 for an E-Commerce Starter Store, ₹7,999 for an SEO-ready Business Website, ₹9,999 for a Branding & Social Media Launch Package, and ₹15,000 for Essential ERP/CRM automation. Ongoing SEO and ad retainers are scoped transparently to your growth goals.",
  },
  {
    question: "How do you help local businesses rank on Google Search and Google Maps in Mira Bhayandar?",
    answer:
      "We optimize your Google Business Profile categories, local keywords, and Name-Address-Phone (NAP) consistency, implement LocalBusiness and FAQ JSON-LD schema, improve Core Web Vitals page speed, and build location-targeted landing pages for Mira Road, Bhayandar, and nearby Mumbai suburbs.",
  },
  {
    question: "Can we meet your team locally in Mira Bhayandar before starting?",
    answer:
      "Yes. Our primary office is in Mira Bhayandar (Maharashtra 401105). You can connect with our engineering and growth team directly via phone (+91 70218 27910), WhatsApp, Google Meet, or schedule a local consultation.",
  },
];

export default function DigitalMarketingMiraBhayandarPage() {
  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 relative overflow-hidden pb-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16">
        {/* Visual Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#0055DA]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/services" className="hover:text-[#0055DA]">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-bold">
            Digital Marketing Agency in Mira Road &amp; Bhayandar
          </span>
        </nav>

        {/* Hero Section */}
        <header className="mb-16 sm:mb-20">
          <div className="v2-pill mb-5">
            Mira Road &amp; Bhayandar &bull; Local Growth &amp; Web Studio
          </div>
          <h1 className="text-[2.25rem] sm:text-[3.5rem] lg:text-[4rem] font-black leading-[1.08] tracking-tight text-slate-950 mb-6 max-w-[920px]">
            Digital Marketing Agency in{" "}
            <AlternatingText italicLast>Mira Road &amp; Bhayandar</AlternatingText>
          </h1>
          <p className="text-base sm:text-lg text-[#111111] leading-relaxed max-w-[820px] font-medium mb-8">
            V2 Labs Global is a full-stack digital marketing and web engineering agency based in{" "}
            <strong>Mira Bhayandar (401105)</strong>. We help local businesses, clinics, real estate
            firms, manufacturers, and D2C brands grow with{" "}
            <strong>Local SEO, Google Maps rankings, Google &amp; Meta Ads, social media reels, and fast conversion websites</strong>
            —with transparent packages starting from <strong>₹2,999 one-time</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-[#0055DA] hover:bg-[#0044B3] text-white font-extrabold rounded-full text-sm transition-colors shadow-sm"
            >
              Get a Free Local Growth Audit
            </Link>
            <Link
              href="/plans/web-development"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-white border border-slate-200 hover:border-slate-400 text-slate-900 font-extrabold rounded-full text-sm transition-colors"
            >
              View Plans from ₹2,999
            </Link>
            <WhatsAppButton
              label="WhatsApp Mira Bhayandar Team"
              message="Hi V2 Labs Global, I'm looking for digital marketing and website services in Mira Road / Bhayandar."
              location="mira_bhayandar_dm_hero"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold text-sm transition-colors"
            />
          </div>
        </header>

        {/* Local Studio & NAP Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-[2rem] font-black text-slate-950 tracking-tight mb-4 leading-tight">
              Why Mira Road &amp; Bhayandar Businesses Choose V2 Labs Global
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
              Most agencies run generic ad templates on slow websites that leak leads. Because our
              engineering and marketing team works together in <strong>Mira Bhayandar</strong>, we
              connect every campaign directly to fast Next.js, WordPress, or Shopify landing pages,
              clean LocalBusiness schema, and automated WhatsApp + CRM lead capture.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              Whether you want to rank in the Google Maps 3-pack for Mira Road &amp; Bhayandar
              searches, generate qualified leads via Google &amp; Instagram ads, or launch a brand
              that stands out locally and globally, you get fixed transparent pricing and 100%
              ownership of your website, ad accounts, and customer data.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Google Maps & Local Pack SEO",
                "High-ROI Meta & Google Ads",
                "Sub-Second Next.js & WordPress Sites",
                "100% Account, Code & Data Ownership",
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-bold text-slate-900">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="v2-card h-full flex flex-col justify-between">
              <div>
                <span className="v2-pill mb-4">Local Studio &amp; HQ</span>
                <h3 className="text-xl font-black text-slate-950 mb-5">
                  V2 Labs Global — Mira Bhayandar
                </h3>
                <dl className="space-y-3.5 text-sm">
                  <div className="border-b border-slate-200/70 pb-3">
                    <dt className="text-[0.68rem] font-extrabold uppercase tracking-wider text-slate-500">
                      Location
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      Mira Bhayandar, Maharashtra 401105, India
                    </dd>
                  </div>
                  <div className="border-b border-slate-200/70 pb-3">
                    <dt className="text-[0.68rem] font-extrabold uppercase tracking-wider text-slate-500">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      <a href="tel:+917021827910" className="hover:text-[#0055DA]">
                        +91 70218 27910
                      </a>
                    </dd>
                  </div>
                  <div className="border-b border-slate-200/70 pb-3">
                    <dt className="text-[0.68rem] font-extrabold uppercase tracking-wider text-slate-500">
                      Email
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      <a href="mailto:contact@v2labsglobal.com" className="hover:text-[#0055DA]">
                        contact@v2labsglobal.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.68rem] font-extrabold uppercase tracking-wider text-slate-500">
                      Hours
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      Mon – Sat, 9:00 AM – 8:00 PM IST
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="pt-5 mt-5 border-t border-slate-200/70 flex flex-wrap gap-4 text-xs font-bold">
                <Link href="/locations/mira-bhayandar" className="text-[#0055DA] hover:underline">
                  Mira Bhayandar HQ Details &rarr;
                </Link>
                <Link href="/locations/bhayandar" className="text-[#0055DA] hover:underline">
                  Bhayandar Services &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section className="mb-20">
          <div className="mb-10">
            <span className="v2-pill mb-3">Full-Funnel Growth Services</span>
            <h2 className="text-2xl sm:text-[2.2rem] font-black text-slate-950 tracking-tight">
              SEO, Google Maps, Ads, Social Media &amp; Websites Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GROWTH_SERVICES.map((service) => (
              <div key={service.title} className="v2-card flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-950 mb-2.5">{service.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.desc}</p>
                </div>
                <Link
                  href={service.href}
                  className="text-xs font-extrabold uppercase tracking-wider text-[#0055DA] hover:underline"
                >
                  {service.linkLabel} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Transparent Starting Packages */}
        <section className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="v2-pill mb-3">Transparent Pricing</span>
              <h2 className="text-2xl sm:text-[2.2rem] font-black text-slate-950 tracking-tight">
                Starting Packages for Local Businesses &amp; Brands
              </h2>
            </div>
            <Link
              href="/plans/web-development"
              className="text-sm font-extrabold text-[#0055DA] hover:underline shrink-0"
            >
              Compare All Plans &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STARTING_PACKAGES.map((pkg) => (
              <div key={pkg.name} className="v2-card flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-950 mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span className="text-2xl font-black text-[#0055DA]">{pkg.price}</span>
                    <span className="text-xs font-bold text-slate-500">{pkg.note}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {pkg.desc}
                  </p>
                </div>
                <Link
                  href={pkg.href}
                  className="text-xs font-extrabold text-slate-900 hover:text-[#0055DA]"
                >
                  View Package Details &rarr;
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Areas Served */}
        <section className="mb-20 border-t border-slate-200/80 pt-12">
          <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-3">
            Serving Every Commercial Hub Across Mira Road &amp; Bhayandar
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mb-6 leading-relaxed">
            From clinics, coaching institutes, restaurants, and retail showrooms to real estate
            developers and industrial units, we support businesses across:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LOCAL_AREAS.map((area) => (
              <div
                key={area}
                className="rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-slate-800"
              >
                {area}
              </div>
            ))}
          </div>
        </section>

        {/* Direct FAQ Section */}
        <FaqSection items={FAQS} />

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-[#0055DA] to-[#003899] text-white p-8 sm:p-12 text-center shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">
            Ready to Rank #1 in Mira Road &amp; Bhayandar?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto mb-7 leading-relaxed">
            Book a free strategy call with V2 Labs Global to audit your Google Business Profile,
            website speed, SEO keywords, and ad funnel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-full bg-white text-slate-950 font-extrabold text-sm hover:bg-slate-100 transition-colors"
            >
              Request Free SEO &amp; Growth Audit
            </Link>
            <Link
              href="/services/digital-marketing"
              className="px-7 py-3.5 rounded-full border border-white/40 text-white font-extrabold text-sm hover:bg-white/10 transition-colors"
            >
              All Digital Marketing Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
