"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import AlternatingText from "@/components/AlternatingText";
import ServicesFanCarousel from "@/components/ServicesFanCarousel";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ClientTestimonials from "@/components/ClientTestimonials";
import SpriteIcon from "@/components/SpriteIcon";
import { trackEvent } from "@/lib/analytics";
import {
  AnimatedHubImage,
  AnimatedLaptopImage,
  DigitalDominanceShowcase,
  HomeFaqAccordion,
  MouseTrackingAnimation,
} from "@/components/HomeClientWidgets";

const PARTNER_COMPANIES = [
  { name: "Caldreplus", logo: "/companies/calendar-plus.jpeg" },
  { name: "Freelancer Wala", logo: "/companies/freelancer-wala.jpeg" },
  { name: "Meckon Flex", logo: "/companies/meckon-flex.jpeg" },
  { name: "Naya-Job", logo: "/companies/naya-job.jpeg" },
  { name: "Placfy AI", logo: "/companies/placfy-ai.jpeg" },
  { name: "ThinknShop", logo: "/companies/thinkn-shop.jpeg" },
  { name: "WebProArts", logo: "/companies/webpro-arts.jpeg" },
] as const;

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    desc: "We map your business goals, user flows, technical stack, and measurable KPIs.",
  },
  {
    step: "02",
    title: "UI/UX Design & Prototyping",
    desc: "We create wireframes, accessible design systems, and clickable prototypes for review.",
  },
  {
    step: "03",
    title: "Agile Software Development",
    desc: "Engineers write modular, tested Next.js, Node.js, and database code in two-week sprints.",
  },
  {
    step: "04",
    title: "QA Testing & Launch",
    desc: "We verify cross-browser responsiveness, Core Web Vitals, and deploy with zero downtime.",
  },
  {
    step: "05",
    title: "Ongoing Growth & Support",
    desc: "We handle security updates, feature releases, and technical SEO monitoring after launch.",
  },
] as const;

const INDUSTRIES = [
  { name: "Food & Restaurants", image: "/industry_food.png", alt: "Custom food ordering and restaurant management software interface" },
  { name: "Manufacturing", image: "/industry_manufacturing.png", alt: "Manufacturing ERP inventory and production automation system" },
  { name: "Real Estate", image: "/industry_real_estate.png", alt: "Real estate property portal and lead CRM web platform" },
  { name: "Entertainment", image: "/industry_entertainment.png", alt: "Media streaming and entertainment web platform showcase" },
  {
    name: "Education",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=500",
    alt: "Online education and e-learning web application platform",
  },
  { name: "Healthcare", image: "/industry_healthcare.png", alt: "Healthcare clinic booking and patient management software" },
  { name: "Fashion & Cosmetics", image: "/industry_fashion.png", alt: "Fashion and cosmetics online e-commerce storefront design" },
  { name: "Finance & Investment", image: "/industry_finance.png", alt: "Financial analytics and investment portfolio web dashboard" },
  { name: "AI & Automation", image: "/images/ai-automation-network.jpg", alt: "Artificial intelligence agents and business workflow automation network" },
] as const;

export default function HomeView({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="w-full relative overflow-hidden bg-[#FEFEF3]">
      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden text-slate-900 pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20 border-b border-slate-200/70 bg-[#DCECF7]"
      >
        <Image
          src="/images/hero-sky-bg.jpg"
          alt="Soft blue sky backdrop for V2 Labs Global web and software development hero"
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#FEFEF3] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14">
            <h1 className="text-[clamp(2.2rem,4.8vw,4.25rem)] font-extrabold text-slate-950 leading-[1.06] tracking-[-0.03em]">
              <span className="block">Web &amp; Software Development Company in Mumbai.</span>
              <span className="block mt-1">
                Built for Business{" "}
                <em className="font-serif italic font-normal tracking-normal pr-1 text-[#0055DA]">
                  Growth
                </em>
              </span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-start text-left pb-2">
              <p className="text-sm sm:text-[0.95rem] text-slate-700 leading-relaxed mb-6 max-w-[300px]">
                <strong className="font-bold text-slate-950">Discover custom web platforms</strong>,
                AI workflow systems, and ERP/CRM software built in Mumbai for speed, SEO, and lasting scale.
              </p>

              <Link
                href="/contact"
                onClick={() => trackEvent("cta_click", { location: "home_hero", label: "Start your project" })}
                aria-label="Start your custom web or software development project with V2 Labs Global"
                className="inline-flex items-center gap-3.5 bg-white hover:bg-slate-50 text-slate-950 font-semibold text-sm pl-5 pr-2 py-2 rounded-full border border-slate-200/90 shadow-sm hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Start your project</span>
                <span className="w-8 h-8 rounded-full bg-[#0055DA] text-white flex items-center justify-center shrink-0">
                  <SpriteIcon id="arrow-right" className="w-4 h-4" />
                </span>
              </Link>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                <Link href="/plans/web-development" className="hover:text-[#0055DA] transition-colors">
                  Explore Website &amp; Software Plans &rarr;
                </Link>
                <a
                  href="https://wa.me/917021827910?text=Hi%20V2%20Labs%20Global,%20I%20would%20like%20to%20discuss%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { location: "home_hero" })}
                  className="inline-flex items-center gap-1.5 hover:text-[#0055DA] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col items-center justify-end">
              <Image
                src="/images/hero-beanbag-cutout.png"
                alt="V2 Labs Global engineer working on custom web and software solutions"
                width={760}
                height={820}
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 440px, 500px"
                className="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[470px] h-auto object-contain select-none"
              />
            </div>

            <div className="order-3 lg:col-span-3 flex justify-start lg:justify-end">
              <div className="w-full lg:max-w-[290px] rounded-[28px] bg-white border border-slate-200 shadow-sm p-5 sm:p-6 text-left">
                <div className="flex items-center -space-x-2 mb-5">
                  <span className="w-9 h-9 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-[#0055DA]">
                    <SpriteIcon id="globe" className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-emerald-600">
                    <SpriteIcon id="bolt" className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-indigo-50 border-2 border-white flex items-center justify-center text-indigo-600">
                    <SpriteIcon id="layers" className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-amber-50 border-2 border-white flex items-center justify-center text-amber-600">
                    <SpriteIcon id="chart" className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-xl sm:text-2xl font-bold text-slate-950 leading-[1.15] tracking-tight mb-2">
                  Scale your
                  <br />
                  Digital <em className="font-serif italic font-normal text-[#0055DA]">Presence</em>
                </p>

                <p className="text-xs sm:text-[0.8rem] text-slate-600 leading-relaxed mb-5">
                  Websites, Shopify stores, AI agents, and custom ERP &amp; CRM systems engineered to convert.
                </p>

                <div className="h-1.5 w-full bg-slate-200/80 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-[#0055DA] rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY BRANDS */}
      <div className="border-b border-slate-200/60 bg-[#FEFEF3] py-8 md:py-10">
        <div className="max-w-[1200px] mx-auto px-4">
          <p className="text-center text-sm sm:text-base font-bold tracking-widest text-[#111111] uppercase mb-6">
            Brands &amp; Products We Have Worked With
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {PARTNER_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center w-28 sm:w-36 h-14 sm:h-16 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
              >
                <Image
                  src={company.logo}
                  alt={`${company.name} brand logo, V2 Labs Global partner`}
                  width={150}
                  height={64}
                  loading="lazy"
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 1: INTRO */}
      <section className="py-10 md:py-14 bg-[#FEFEF3] border-b border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 relative flex justify-center">
            <AnimatedHubImage />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] mb-6">
              Custom Web, AI, and{" "}
              <AlternatingText>Enterprise Software</AlternatingText>{" "}
              Built in Mira Bhayandar
            </h2>
            <p className="text-base sm:text-lg text-[#111111] mb-4 font-medium leading-relaxed">
              V2 Labs Global is a web and software development company headquartered in Mira Bhayandar, Mumbai. We partner with startups, SMEs, and growing enterprises across Thane, Maharashtra, and global markets.
            </p>
            <p className="text-base text-slate-700 mb-6 leading-relaxed">
              Every engagement pairs clean full-stack code with technical SEO and practical business workflows. We build systems you own completely without agency bloat or per-seat software lock-in.
            </p>
            <ul className="space-y-4">
              {[
                "Direct engineering collaboration in GitHub and Slack with weekly sprint demos",
                "SEO-first Next.js, React, Node.js, Django, and PostgreSQL architecture",
                "100% ownership of custom source code, databases, and design systems",
              ].map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-[#111111]/10 text-[#111111] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    &#10003;
                  </span>
                  <span className="text-slate-700 font-semibold text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServicesFanCarousel />

      {/* VISUAL SHOWCASE: ENGINEERING IMPACT */}
      <section className="py-10 md:py-14 bg-[#FEFEF3] border-t border-slate-200/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
          <div className="flex-1 relative flex justify-center w-full max-w-[580px] lg:max-w-none">
            <AnimatedLaptopImage />
          </div>
          <div className="flex-1 w-full max-w-[580px] lg:max-w-none lg:pl-10">
            <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] mb-6">
              Extend Your <AlternatingText italicLast>Engineering Impact</AlternatingText>
            </p>
            <p className="text-lg text-[#111111] mb-8 font-medium leading-relaxed max-w-[500px]">
              Integrate custom analytics, automated CI/CD pipelines, and real-time uptime monitoring directly into your business applications.
            </p>
            <div className="space-y-5">
              {[
                { title: "Advanced Analytics", desc: "Track user journeys, lead funnels, and application performance cleanly." },
                { title: "Pipeline Automation", desc: "Reduce manual effort with automated testing, deployments, and data syncs." },
                { title: "Real-Time Monitoring", desc: "Catch errors and latency spikes early across web and API infrastructure." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                    &#10003;
                  </div>
                  <div>
                    <p className="text-lg font-bold text-slate-900 mb-1">{item.title}</p>
                    <p className="text-[#111111] font-medium text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/services" className="inline-flex items-center gap-2 text-[#111111] font-bold text-lg hover:underline">
                Explore All Web &amp; Software Services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL SHOWCASE: DIGITAL DOMINANCE */}
      <section className="py-10 md:py-14 bg-[#FEFEF3] text-slate-900 overflow-hidden border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8 md:mb-10">
            <p className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter uppercase font-Outfit text-slate-950">
              Digital <span className="text-[#0055DA]">Dominance.</span>
            </p>
            <p className="text-slate-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed font-poppins font-medium">
              From <strong className="text-slate-900 font-bold">Custom Web Development</strong> to <strong className="text-slate-900 font-bold">Performance Marketing</strong>, V2 Labs Global builds integrated growth systems tailored to your revenue goals.
            </p>
          </div>
          <DigitalDominanceShowcase />
        </div>
      </section>

      <WhyChooseUsSection />

      {/* SECTION 4: OUR PROCESS */}
      <section id="process" className="py-14 sm:py-20 bg-[#FEFEF3] border-t border-slate-200/60 relative overflow-hidden">
        <MouseTrackingAnimation />
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="v2-pill mb-4">Agile Execution</div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-950 tracking-tight leading-tight mb-4">
              Our Five-Step Software Development Process
            </h2>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Every project moves through five structured stages from initial discovery to long-term support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="v2-card flex flex-col justify-between">
                <div>
                  <span className="text-3xl font-black text-[#0055DA]/30 block mb-2">{item.step}</span>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <section id="industries" className="py-10 md:py-14 bg-[#FEFEF3] px-4 md:px-12 lg:px-24 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
              Industries We Serve Across Mumbai and India
            </h2>
            <p className="text-slate-600 font-medium max-w-2xl mx-auto">
              We tailor web platforms, ERP workflows, and automation systems to the operational needs of each sector.
            </p>
            <div className="w-24 h-1 bg-[#0055DA] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="group relative h-64 md:h-80 overflow-hidden rounded-3xl bg-slate-200 shadow-lg">
                <Image
                  src={ind.image}
                  alt={ind.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081E3F]/90 via-[#081E3F]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-4 text-center">
                  <p className="text-white font-bold text-sm md:text-xl uppercase tracking-wider">{ind.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL PRESENCE */}
      <section className="py-14 sm:py-20 bg-[#FEFEF3] border-t border-slate-200/80 text-slate-900">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-8">
            <div className="v2-pill mb-4">Local Presence &bull; Regional Reach</div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-950 tracking-tight leading-tight mb-4">
              Serving Businesses Across Mumbai and <em className="font-serif italic font-normal pr-0.5 text-[#0055DA]">Maharashtra</em>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Headquartered in Mira Bhayandar, V2 Labs Global delivers custom software development, e-commerce engineering, and technical SEO across the Mumbai Metropolitan Region, pan-India, and international time zones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {[
              { area: "Mira Bhayandar & Vasai-Virar", cities: "Mira Bhayandar, Bhayandar, Mira Road, Kashimira, Vasai, Virar" },
              { area: "Western Suburbs & Mumbai", cities: "Borivali, Kandivali, Malad, Andheri, Bandra, Dadar, Mumbai Central" },
              { area: "MMR & Maharashtra", cities: "Thane, Navi Mumbai, Kurla, Pune, Nashik, and industrial corridors" },
              { area: "Pan-India & Global", cities: "Vapi, Gujarat, Bengaluru, Delhi NCR, US, UK, UAE, and remote clients" },
            ].map((region) => (
              <div key={region.area} className="v2-card">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#0055DA] mb-1.5">{region.area}</h3>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">{region.cities}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-slate-600">Looking for a software engineering partner in Mumbai?</p>
            <div className="flex gap-4">
              <Link href="/locations/mira-bhayandar" className="text-xs font-bold uppercase tracking-wider text-slate-900 hover:text-[#0055DA]">
                Mira Bhayandar Office Details &rarr;
              </Link>
              <Link href="/contact" className="text-xs font-bold uppercase tracking-wider text-[#0055DA] hover:text-[#0044B3]">
                Schedule a Live Software Consultation &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClientTestimonials />

      {/* FIXED PRICING LOGIC, TECH STACK & PROOF POINTS */}
      <section className="py-14 sm:py-20 bg-[#FEFEF3] border-t border-slate-200/70">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0055DA] mb-2">
              Transparent Fixed-Price Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight mb-4">
              Built on Fixed One-Time Pricing—With Full Ownership
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Unlike agencies that lock small businesses into compounding monthly software retainers or per-seat SaaS subscriptions, V2 Labs Global structures projects on transparent, one-time milestone fees. You receive clean production code, documentation, and complete repository ownership at handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="v2-card">
              <h3 className="text-lg font-black text-slate-950 mb-2">Who We Build For</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                We partner with startups, D2C brands, manufacturers, and growing service businesses across Mumbai, India, and global markets (US, UK, UAE) replacing slow templates or manual spreadsheets.
              </p>
              <p className="text-xs font-semibold text-slate-700">
                Direct collaboration in English, Hindi, Marathi, and Gujarati via email, WhatsApp, and Google Meet.
              </p>
            </div>

            <div className="v2-card">
              <h3 className="text-lg font-black text-slate-950 mb-2">Starting Project Tiers</h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                <li><strong>Starter Website:</strong> from ₹2,999 one-time (<Link href="/plans/web-development" className="text-[#0055DA] underline">Web Plans</Link>)</li>
                <li><strong>E-Commerce Starter Store:</strong> from ₹4,999 one-time (<Link href="/plans/ecommerce" className="text-[#0055DA] underline">Store Plans</Link>)</li>
                <li><strong>Branding Starter Package:</strong> from ₹9,999 one-time (<Link href="/plans/branding" className="text-[#0055DA] underline">Brand Plans</Link>)</li>
                <li><strong>Essential ERP &amp; CRM:</strong> from ₹15,000 one-time (<Link href="/plans/erp-crm" className="text-[#0055DA] underline">ERP Plans</Link>)</li>
              </ul>
            </div>

            <div className="v2-card">
              <h3 className="text-lg font-black text-slate-950 mb-2">Production Tech Stack &amp; Proof</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Prisma, Redis, Shopify 2.0 Liquid, WordPress/WooCommerce, and LLM/WhatsApp APIs.
              </p>
              <p className="text-xs text-slate-700 v2-card-sm">
                <strong>Benchmark:</strong> [CLIENT RESULT: e.g., Core Web Vitals score lift, load-time drop, or staff hours automated post-launch].
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Custom Web & Next.js Development",
                href: "/services/website-development",
                desc: "Sub-second marketing websites, service portals, and headless CMS builds engineered in Next.js, React, and TypeScript with semantic HTML, structured JSON-LD schema, and clean Core Web Vitals.",
              },
              {
                title: "Shopify & E-Commerce Storefronts",
                href: "/services/web-development/shopify",
                desc: "High-converting Shopify 2.0 Liquid stores, WooCommerce setups, and custom B2B e-commerce portals wired with Razorpay, UPI, Shiprocket shipping, COD OTP verification, and ERP inventory sync.",
              },
              {
                title: "Custom ERP & CRM Software",
                href: "/services/erp-development",
                desc: "Bespoke inventory, Bill of Materials (BOM), GST e-invoicing, Tally Prime synchronization, staff attendance, and automated WhatsApp/Meta lead CRM pipelines with zero per-seat fees.",
              },
              {
                title: "AI Automation & Autonomous Agents",
                href: "/services/ai-automation",
                desc: "24/7 WhatsApp lead qualification bots, document and invoice PDF parsers, and internal RAG knowledge bases integrated directly with your PostgreSQL database and CRM.",
              },
              {
                title: "Branding & UI/UX Design Systems",
                href: "/services/ui-ux-brand",
                desc: "Startup launch identities, logos, typography systems, Figma product prototypes, social creative packs, and conversion-focused landing layouts tailored to your buyer journey.",
              },
              {
                title: "Technical SEO & Performance Growth",
                href: "/services/seo-services",
                desc: "Crawl hygiene, canonical architecture, XML sitemaps, local Mumbai search optimization, Answer Engine Optimization (AEO), and GA4 conversion tracking wired into every launch.",
              },
            ].map((svc) => (
              <div key={svc.href} className="v2-card">
                <h3 className="text-base font-black text-slate-950 mb-2">
                  <Link href={svc.href} className="hover:text-[#0055DA] transition-colors">{svc.title}</Link>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 v2-card grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-black text-slate-950 mb-2">
                Why Companies Switch From Templates &amp; SaaS to V2 Labs Global
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2.5">
                Many small and mid-sized businesses start on slow page-builder websites or stitch together five disconnected SaaS tools for CRM leads, invoicing, inventory, and WhatsApp follow-ups. Over three years, compounding monthly seat licenses, slow mobile Core Web Vitals, and brittle manual spreadsheets drain both budget and sales conversion rates.
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Our Mumbai engineering team consolidates those fragmented workflows into fast Next.js web platforms, high-converting Shopify storefronts, and unified PostgreSQL ERP/CRM portals you own outright. Every engagement starts with a written technical specification, fixed milestone pricing, weekly staging demos, clean Git repository history, and zero ongoing vendor lock-in.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-950 mb-2">
                How We Collaborate With Indian &amp; International Clients
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2.5">
                From local founders in Mira Bhayandar, Thane, and Mumbai to remote teams across the US, UK, UAE, Australia, and Europe, we run transparent asynchronous and live sprint check-ins via email, WhatsApp (+91 70218 27910), Slack, and Google Meet. Working hours cover Mon–Sat 9:00 AM–6:00 PM IST with overlapping timezone windows for international calls.
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                NDAs and written service agreements are available before kickoff. Payments are supported via UPI, bank transfer, Stripe, PayPal, and Wise, and complete source code, Figma design files, cloud scripts, and documentation transfer directly to your company account at final handover.
              </p>
              <div className="text-xs text-slate-700 space-y-1">
                <p><strong>Pre-Launch Quality Gate:</strong> Mobile Lighthouse verification, semantic headings, JSON-LD validation, SSL security checks, and clean XML sitemap generation.</p>
                <p><strong>Post-Launch Ownership:</strong> Full GitHub repository access, PostgreSQL schema backups, zero proprietary runtime lock-in, and optional maintenance SLAs.</p>
              </div>
            </div>
          </div>

          <div className="v2-card">
            <h3 className="text-lg font-black text-slate-950 mb-3">
              Featured Engineering Guides &amp; Case Studies
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
              Before scoping your build, explore how our engineers approach custom SaaS architecture, total cost of ownership versus subscription tools, and AI automation workflows across real production deployments:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="v2-card-sm">
                <h4 className="font-bold text-slate-950 mb-1">
                  <Link href="/work/calendar-plus" className="text-[#0055DA] hover:underline">Calendar Plus SaaS Case Study</Link>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Custom multi-tenant booking SaaS engineered in Next.js, Node.js, and PostgreSQL with timezone scheduling and [CLIENT RESULT: operational benchmark].
                </p>
              </div>
              <div className="v2-card-sm">
                <h4 className="font-bold text-slate-950 mb-1">
                  <Link href="/blog/erp-crm/custom-erp-vs-saas-scaling" className="text-[#0055DA] hover:underline">Custom ERP vs SaaS Total Cost</Link>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Three-year comparison showing how fixed-fee bespoke ERP systems eliminate compounding per-seat license costs for scaling teams.
                </p>
              </div>
              <div className="v2-card-sm">
                <h4 className="font-bold text-slate-950 mb-1">
                  <Link href="/blog/category/ai-automation" className="text-[#0055DA] hover:underline">AI Workflow Automation Guides</Link>
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Technical articles covering 24/7 WhatsApp lead qualification bots, invoice PDF extraction, and private enterprise RAG knowledge bases.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Every project starts with a documented scope, realistic milestone schedule, and clear handover checklist: domain and SSL provisioning, responsive cross-browser QA, schema markup verification matching visible copy, clean XML sitemaps, and direct source code ownership in Git. Whether you need a Starter Website from ₹2,999, an E-Commerce store from ₹4,999, Branding from ₹9,999, or Essential ERP from ₹15,000, our Mumbai team builds durable digital foundations engineered for search rankings, speed, and measurable conversion growth.
            </p>
            <p className="mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Beyond initial launch, V2 Labs Global supports continuous product evolution—including WhatsApp Business Cloud API integrations, Tally Prime and GST e-invoice connectors, automated lead scoring, custom admin reporting dashboards, and Core Web Vitals tuning as catalog traffic grows. Book a free discovery call or message our engineering desk directly on WhatsApp to receive a written timeline and itemized one-time project estimate within 24 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <section id="info" className="py-16 sm:py-22 bg-[#FEFEF3] border-t border-slate-200/70">
        <div className="max-w-[820px] mx-auto px-5 flex flex-col items-center">
          <div className="text-center mb-10">
            <p className="text-[#0055DA] font-extrabold uppercase text-xs tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-slate-950 tracking-[-0.025em] leading-[1.1] mb-4">
              Frequently Asked <em className="font-serif italic font-normal pr-0.5 text-[#0055DA]">Questions</em>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-[580px] mx-auto leading-relaxed font-medium">
              Clear answers about our development timelines, ERP and CRM capabilities, code ownership, and pricing.
            </p>
          </div>
          <HomeFaqAccordion items={faqs} />
        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1E6BFF] to-[#0055DA] text-white pt-10 sm:pt-12 pb-0">
        <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="order-2 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start items-end self-end">
              <Image
                src="/images/cta-model-cutout.png"
                alt="V2 Labs Global software consultant welcoming new project inquiries"
                width={682}
                height={980}
                loading="lazy"
                sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 380px"
                className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[360px] h-auto object-contain object-bottom select-none"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 text-left pb-4 lg:pb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-black tracking-tight leading-[1.08] mb-4 text-white">
                <span className="block">Need a website or software?</span>
                <span className="block mt-1">
                  We&apos;ll build it <em className="font-serif italic font-normal pr-1">today!</em>
                </span>
              </h2>

              <p className="text-blue-100 text-sm sm:text-base max-w-xl mb-8 leading-relaxed">
                From high-converting Next.js websites and Shopify stores to AI workflow automations and custom ERP/CRM systems—launch faster with our Mumbai engineering team.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="tel:+917021827910"
                  onClick={() => trackEvent("phone_click", { location: "home_bottom_cta" })}
                  className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-bold text-lg sm:text-2xl tracking-tight transition-colors"
                >
                  <SpriteIcon id="phone" className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" />
                  <span>+91 70218 27910</span>
                </a>

                <span className="text-sm font-medium text-blue-100/90">Or</span>

                <Link
                  href="/contact"
                  onClick={() => trackEvent("cta_click", { location: "home_bottom_cta", label: "Request a Project Quote" })}
                  aria-label="Request a custom website or software development quote"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-white hover:bg-slate-50 text-[#0055DA] font-bold text-sm rounded-xl shadow-sm transition-all"
                >
                  Request a Project Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
