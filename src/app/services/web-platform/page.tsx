"use client";

import Link from "next/link";
import RelatedServiceLinks from "@/components/RelatedServiceLinks";
import AlternatingText from "@/components/AlternatingText";
import FaqSection from "@/components/FaqSection";
import SpriteIcon from "@/components/SpriteIcon";
import WhatsAppButton from "@/components/WhatsAppButton";
import { trackEvent } from "@/lib/analytics";

export default function WebPlatformPage() {
  const STACKS = [
    {
      title: "Frontend Engineering",
      badge: "User Interface & Experience",
      desc: "Pixel-perfect conversion of designs into blazing-fast, responsive web interfaces. We construct semantic, accessible React layouts with flawless Core Web Vitals.",
      techs: ["Next.js (App Router)", "React 19 & TypeScript", "Tailwind CSS v4", "Framer Motion Animations"],
      gradient: "from-[#0055DA] to-[#111111]",
      iconId: "monitor",
    },
    {
      title: "Backend & Systems",
      badge: "Database & Core API",
      desc: "High-concurrency database schemas and robust API endpoints built to serve millions of monthly requests with sub-millisecond database response times.",
      techs: ["Node.js & Express / NestJS", "PostgreSQL & Prisma ORM", "RESTful & GraphQL APIs", "Redis Caching Layers"],
      gradient: "from-[#8b5cf6] to-[#d946ef]",
      iconId: "database",
    },
    {
      title: "Headless CMS & Commerce",
      badge: "Decoupled Content Brokerage",
      desc: "Empowering content editors with flexible interfaces while keeping the frontend static, ultra-secure, and isolated from server-side database vulnerabilities.",
      techs: ["Headless WordPress & GraphQL", "Strapi / Sanity.io CMS", "Shopify Storefront API", "Next.js Static Revalidation (ISR)"],
      gradient: "from-[#f59e0b] to-[#ec4899]",
      iconId: "globe",
    },
  ] as const;

  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 font-Outfit relative overflow-hidden pb-24">
      <div className="absolute top-[8%] left-[5%] w-[450px] h-[450px] bg-[#111111]/[0.03] rounded-full blur-[140px] pointer-events-none select-none -z-10 animate-float" />
      <div className="absolute top-[32%] right-[5%] w-[550px] h-[550px] bg-[#2A2A2A]/[0.02] rounded-full blur-[160px] pointer-events-none select-none -z-10 animate-pulse duration-[12s]" />
      <div className="absolute right-[-40px] top-[2%] w-[350px] h-[350px] bg-[radial-gradient(#111111_3px,transparent_3px)] [background-size:24px_24px] opacity-[0.18] -z-10 pointer-events-none select-none" />

      <div className="max-w-[1100px] mx-auto px-6 pt-16">
        {/* SECTION 1: HERO & CORE HEADING STATEMENT */}
        <header className="mb-20 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#111111]/[0.08] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase text-[#111111] tracking-[0.18em] mb-6 border border-[#111111]/20 shadow-[0_2px_10px_rgba(0,85,218,0.05)]">
            <span className="w-1.5 h-1.5 bg-[#111111] rounded-full animate-ping" />
            Performance Engine
          </div>

          <h1 className="text-[2.5rem] sm:text-[4rem] font-black leading-[1.08] text-slate-900 tracking-tight mb-6 max-w-[850px]">
            High-Performance Web <AlternatingText italicLast>Development Services</AlternatingText>
          </h1>

          <p className="text-[#111111] text-base sm:text-lg lg:text-[1.08rem] leading-[1.8] max-w-[800px] font-medium mb-8">
            We architect and develop enterprise-level web platforms prioritizing speed, SEO, and structural integrity. Utilizing React, Next.js, and secure backend systems, we construct highly polished digital experiences built to convert visitors and scale effortlessly.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_click", { location: "service_hero_web_development", label: "Start Your Project" })}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0055DA] hover:bg-[#0044B3] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full transition-colors shadow-xs"
            >
              <span>Start Your Project</span>
              <SpriteIcon id="arrow-right" className="w-4 h-4" />
            </Link>
            <WhatsAppButton
              label="WhatsApp Consultation"
              message="Hi V2 Labs Global, I'd like to discuss a web development project."
              location="service_hero_web_development"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full transition-colors shadow-xs"
            />
          </div>
        </header>

        {/* CONNECTED WEB DEVELOPMENT PLATFORMS */}
        <section className="mb-20 relative z-10">
          <div className="mb-8">
            <div className="inline-block bg-[#0055DA]/[0.08] text-[#0055DA] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase tracking-widest mb-3">
              Web Platforms
            </div>
            <h2 className="text-2xl sm:text-[2rem] font-black text-[#0F172A] tracking-tight">
              Choose Your Web Development Stack
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-[650px]">
              Explore our specialized engineering tracks across custom Next.js builds, WordPress, Shopify, and scalable e-commerce portals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "Custom Websites",
                tag: "Next.js & React",
                desc: "Sub-second custom websites engineered with modern React, clean SEO markup, and headless CMS speed.",
                href: "/services/website-development",
              },
              {
                name: "WordPress Development",
                tag: "Themes & WooCommerce",
                desc: "Bespoke lightweight WordPress themes, custom plugins, headless GraphQL setups, and core security.",
                href: "/services/web-development/wordpress",
              },
              {
                name: "Shopify Development",
                tag: "D2C & Shopify Plus",
                desc: "Custom Liquid 2.0 storefronts, Razorpay/Cashfree integrations, ERP sync, and checkout conversion tuning.",
                href: "/services/web-development/shopify",
              },
              {
                name: "E-Commerce Platforms",
                tag: "B2B & Multi-Vendor",
                desc: "Custom storefronts, bulk pricing tiers, GST billing workflows, and automated shipping logistics.",
                href: "/services/web-development/ecommerce",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-xs hover:border-[#0055DA] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,85,218,0.08)] transition-all duration-300"
              >
                <div>
                  <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#0055DA] bg-[#0055DA]/[0.08] px-3 py-1 rounded-full mb-3">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-black text-slate-950 group-hover:text-[#0055DA] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium mb-4">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-900 group-hover:text-[#0055DA]">
                  <span>Explore</span>
                  <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 2: DEVELOPMENT PILLARS & TECH STACKS */}
        <section className="mb-24 relative z-10">
          <div className="text-center md:text-left mb-12">
            <div className="inline-block bg-[#111111]/[0.08] text-[#111111] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase tracking-widest mb-3">
              Capabilities
            </div>
            <h2 className="text-2xl sm:text-[2rem] font-black text-[#0F172A] tracking-tight">
              Web Development Frameworks & Solutions
            </h2>
            <p className="text-[#111111] text-sm mt-2 max-w-[650px]">
              Proper, production-ready technological choices designed to eliminate system lag, protect client data, and secure organic search indexing authority.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STACKS.map((stack, idx) => (
              <div
                key={idx}
                className="p-8 rounded-[32px] border border-slate-200/40 bg-white shadow-[0_8px_30px_rgba(0,85,218,0.02)] relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(0,85,218,0.09)] hover:border-[#111111]/30 hover:bg-white group flex flex-col justify-between min-h-[360px]"
              >
                <div className={`h-[5px] w-full absolute top-0 left-0 bg-gradient-to-r ${stack.gradient} rounded-t-[32px]`} />

                <div>
                  <div className="mb-6 relative">
                    <div className="w-12 h-12 rounded-2xl bg-[#111111]/[0.08] text-[#111111] flex items-center justify-center border border-[#111111]/10 group-hover:scale-110 group-hover:bg-[#111111] group-hover:text-white transition-all duration-500 shadow-sm">
                      <SpriteIcon id={stack.iconId} className="w-6 h-6" />
                    </div>
                  </div>

                  <span className="text-[0.62rem] font-black uppercase text-[#111111] tracking-[0.15em] mb-2.5 block">
                    {stack.badge}
                  </span>

                  <h3 className="text-[1.28rem] text-slate-900 mb-3.5 font-black group-hover:text-[#111111] transition-colors duration-300">
                    {stack.title}
                  </h3>

                  <p className="text-[#111111] leading-relaxed text-[0.84rem] mb-6">
                    {stack.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100/60">
                  {stack.techs.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-slate-100/80 hover:bg-slate-100 font-mono text-[0.64rem] font-bold text-[#111111] rounded-md transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: UNDER-THE-HOOD PERFORMANCE FRAMEWORK */}
        <section className="relative z-10 mb-16 sm:mb-20">
          <div className="w-full">
            <div className="max-w-3xl mb-8">
              <div className="inline-block bg-[#111111]/[0.08] text-[#111111] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase tracking-widest mb-3.5 w-fit">
                Performance Sweep
              </div>

              <h2 className="text-2xl sm:text-[2rem] font-black text-[#0F172A] tracking-tight mb-4">
                Our Core Web Performance Standards
              </h2>

              <p className="text-[#111111] text-sm leading-relaxed font-medium">
                We believe premium aesthetics must be supported by bulletproof technical implementations. Every web platform leaving our studio is calibrated to hit elite technical benchmarks:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: "Brotli Compression Layers",
                  desc: "Asset packages are heavily compressed before network transfers, shrinking file payloads by up to 80% to ensure instantaneous loading.",
                },
                {
                  title: "Static Cache Brokerage",
                  desc: "Leveraging static incremental regeneration (ISR) and Edge server CDNs to serve page payloads within 150ms from anywhere in the world.",
                },
                {
                  title: "100/100 Lighthouse & SEO Metrics",
                  desc: "Engineered with semantic HTML5 hierarchies, structured metadata injections, and optimized image compression to secure top search rankings.",
                },
                {
                  title: "Safe Serverless API Gateways",
                  desc: "Decoupling standard routing layouts from backend APIs to prevent database injections and maintain 100% platform uptime.",
                },
              ].map((spec, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#0055DA]/40 transition-all duration-300">
                  <h4 className="text-slate-900 font-extrabold text-[0.88rem] tracking-tight mb-2">{spec.title}</h4>
                  <p className="text-slate-600 text-xs leading-relaxed font-normal">{spec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR, PROCESS, PRICING LOGIC & PROOF POINTS */}
        <section className="mb-16 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <h2 className="text-xl font-black text-slate-950 mb-3">Who Our Web Development Service Is For</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              We partner with Indian SMEs, funded startups, D2C brands, and international companies that need fast, search-ready web platforms without recurring agency retainers. Whether you need a corporate website, a custom Next.js portal, a WordPress CMS, or a Shopify storefront, our engineers build clean code you own outright.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <li><strong>Growing B2B &amp; Service Brands:</strong> Lead-generation websites structured for Google Search, local Mumbai visibility, and fast inquiry routing.</li>
              <li><strong>D2C &amp; E-Commerce Sellers:</strong> High-converting Shopify 2.0 and headless Next.js stores with UPI, Razorpay, and Shiprocket sync.</li>
              <li><strong>Product &amp; Operations Teams:</strong> Custom dashboards, customer portals, and API-connected web applications.</li>
            </ul>
          </div>

          <div className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
            <h2 className="text-xl font-black text-slate-950 mb-3">Fixed One-Time Pricing Logic</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Every project is quoted as a fixed one-time milestone fee agreed in writing before development starts. You never pay mandatory monthly software licensing fees to V2 Labs Global.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700 mb-4">
              <li><strong>Starter Websites (from ₹2,999 one-time):</strong> Clean 1–3 page responsive landing sites with SSL, mobile speed, and WhatsApp/form capture.</li>
              <li><strong>Business Websites (from ₹7,999 one-time):</strong> Up to 7 custom pages, SEO-ready architecture, Google Analytics, and WordPress or Next.js delivery.</li>
              <li><strong>Custom Web Platforms (from ₹14,999 one-time):</strong> Custom UI/UX systems, CMS/blog engines, schema markup, and headless API integrations.</li>
            </ul>
            <p className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200/70 rounded-xl px-4 py-2.5">
              Proof Points: [CLIENT RESULT: e.g., Core Web Vitals score lift and organic inquiry growth post-launch] • 100% Git repository &amp; asset ownership transferred on completion.
            </p>
          </div>
        </section>

        <section className="mb-16 relative z-10 p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
          <h2 className="text-xl font-black text-slate-950 mb-4">Our 5-Stage Web Delivery Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-xs">
            {[
              { step: "01 Discovery", desc: "Audit existing pages, search rankings, conversion goals, and integration scope." },
              { step: "02 Architecture", desc: "Plan URL structure, Figma wireframes, and Next.js / WordPress / Shopify stack." },
              { step: "03 Engineering", desc: "Build responsive UI, semantic HTML, JSON-LD schema, and clean API endpoints." },
              { step: "04 QA & Speed", desc: "Verify mobile Core Web Vitals, accessibility, 301 redirects, and form tracking." },
              { step: "05 Launch", desc: "Deploy to Vercel or private VPS, submit sitemap, and hand over full source code." },
            ].map((item) => (
              <div key={item.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <h3 className="font-black text-[#0055DA] mb-1.5">{item.step}</h3>
                <p className="text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection items={[
          {
            question: "What technologies do you use for web development?",
            answer: "We primarily utilize React 19, Next.js (App Router), TypeScript, Tailwind CSS, Node.js, Express, NestJS, and PostgreSQL to construct secure, type-safe, and search-optimized web applications.",
          },
          {
            question: "Will my website be mobile-friendly and search engine optimized?",
            answer: "Yes, every platform we deploy is custom-coded using semantic HTML5, lazy loading, lightweight styling sheets, and responsive flex grid containers. This ensures top Lighthouse performance and clean mobile rendering.",
          },
          {
            question: "Do you provide headless e-commerce development?",
            answer: "Yes, we specialize in building headless e-commerce systems by integrating Shopify, Strapi, or custom content engines with Next.js frontends to deliver sub-second product pages and frictionless checkout.",
          },
          {
            question: "Can you migrate a legacy website to a modern tech stack?",
            answer: "Absolutely. We migrate legacy WordPress, PHP, or React sites to Next.js while preserving indexing value using proper 301 redirection maps and canonical headers alignment.",
          },
          {
            question: "How is web development pricing structured at V2 Labs Global?",
            answer: "Projects are priced as fixed one-time fees based on page count, platform (Next.js, WordPress, or Shopify), and custom integrations—starting from ₹2,999 for Starter sites and ₹7,999 for Business sites.",
          },
          {
            question: "Do we own the source code and hosting after launch?",
            answer: "Yes. Full source code, Figma design files, and deployment configurations belong to you on final payment, with zero recurring agency lock-in.",
          },
        ]} />

        <RelatedServiceLinks
          currentSlug="web-platform"
          heading="Connect web development with adjacent solution pages"
          description="This cluster should help users move from a web development entry point into AI, branding, ERP CRM, SaaS, and marketing services without dead ends."
        />
      </div>
    </div>
  );
}
