import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bot, Globe, Layers, PhoneCall, TrendingUp } from "lucide-react";
import { buildFaqJsonLd, siteConfig } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import AlternatingText from "@/components/AlternatingText";
import ServicesFanCarousel from "@/components/ServicesFanCarousel";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ClientTestimonials from "@/components/ClientTestimonials";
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

const HOME_FAQS = [
  {
    question: "Which web development company serves Mira Bhayandar and Mumbai?",
    answer:
      "V2 Labs Global is headquartered in Mira Bhayandar, Maharashtra, serving businesses across Mumbai, Thane, and India. We build custom Next.js websites, WordPress platforms, and scalable web applications with clean technical SEO.",
  },
  {
    question: "What is the typical cost and timeline for custom ERP or CRM development?",
    answer:
      "Custom CRM and core ERP modules typically take 4 to 10 weeks depending on workflows, integrations, and user roles. We use transparent milestone-based pricing with zero recurring per-seat license fees.",
  },
  {
    question: "How can AI automation help small businesses save time?",
    answer:
      "AI automation handles repetitive tasks like 24/7 WhatsApp and web lead qualification, CRM data entry, appointment scheduling, and invoice summaries—helping small teams respond faster without expanding headcount.",
  },
  {
    question: "How do I choose between Shopify, WordPress, and custom e-commerce?",
    answer:
      "Shopify is ideal for fast D2C launches, WooCommerce on WordPress fits content-heavy catalogs, and a custom Next.js storefront is best for B2B wholesale pricing, custom checkouts, and ERP inventory sync.",
  },
  {
    question: "What support and maintenance do you provide after website or software launch?",
    answer:
      "Every launch includes handover documentation, 100% source code ownership, and optional monthly support plans covering security patches, uptime monitoring, Core Web Vitals checks, and feature updates.",
  },
];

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

export default function Home() {
  const faqJson = buildFaqJsonLd(HOME_FAQS);
  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: `${siteConfig.url}/`,
        name: siteConfig.defaultTitle,
        description: siteConfig.defaultDescription,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#professional-service` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/logo-cover-v2labs.jpeg`,
        },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-web`,
        name: "Custom Website Development",
        serviceType: "Web Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/website-development`,
        areaServed: "Mumbai, India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-ecommerce`,
        name: "E-Commerce Website Development",
        serviceType: "E-Commerce Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/ecommerce-development`,
        areaServed: "Mumbai, India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-ai`,
        name: "AI Automation Services",
        serviceType: "AI Automation",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/ai-automation`,
        areaServed: "India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-erp`,
        name: "ERP Software Development",
        serviceType: "ERP Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/erp-development`,
        areaServed: "India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-crm`,
        name: "CRM Development Services",
        serviceType: "CRM Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/crm-development`,
        areaServed: "India",
      },
      faqJson,
    ],
  };

  return (
    <div className="w-full relative overflow-hidden bg-[#FEFEF3]">
      <div className="absolute inset-0 bg-[#FEFEF3] -z-20 pointer-events-none" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden text-slate-900 pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20 select-none border-b border-slate-200/70 bg-[#DCECF7]"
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
          {/* Top-Center Display Headline */}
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

          {/* 3-Zone Editorial Web Agency Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Bottom-Left: Agency Copy & Pill CTA */}
            <div className="order-2 lg:order-1 lg:col-span-3 flex flex-col items-start text-left pb-2">
              <p className="text-sm sm:text-[0.95rem] text-slate-700 leading-relaxed mb-6 max-w-[300px]">
                <strong className="font-bold text-slate-950">Discover custom web platforms</strong>,
                AI workflow systems, and ERP/CRM software built in Mumbai for speed, SEO, and lasting scale.
              </p>

              <Link
                href="/contact"
                aria-label="Start your custom web or software development project with V2 Labs Global"
                className="inline-flex items-center gap-3.5 bg-white hover:bg-slate-50 text-slate-950 font-semibold text-sm pl-5 pr-2 py-2 rounded-full border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(0,85,218,0.12)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Start your project</span>
                <span className="w-8 h-8 rounded-full bg-[#0055DA] text-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                <Link href="/plans" className="hover:text-[#0055DA] transition-colors">
                  Explore Website &amp; Software Plans &rarr;
                </Link>
                <a
                  href="https://wa.me/917021827910?text=Hi%20V2%20Labs%20Global,%20I%20would%20like%20to%20discuss%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0055DA] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Center: Beanbag Celebration Visual */}
            <div className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col items-center justify-end">
              <div className="relative z-10 flex flex-col items-center justify-end w-full">
                <Image
                  src="/images/hero-beanbag-cutout.png"
                  alt="V2 Labs Global engineer working on custom web and software solutions"
                  width={760}
                  height={820}
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 440px, 500px"
                  className="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[470px] h-auto object-contain select-none"
                />
                <div
                  aria-hidden="true"
                  className="w-[58%] h-5 -mt-2 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(15, 23, 42, 0.16) 0%, rgba(15, 23, 42, 0) 72%)",
                  }}
                />
              </div>
            </div>

            {/* Bottom-Right: Solid White Agency Card */}
            <div className="order-3 lg:col-span-3 flex justify-start lg:justify-end">
              <div className="w-full lg:max-w-[290px] rounded-[28px] bg-white border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.08)] p-5 sm:p-6 text-left">
                {/* Overlapping Capability Badges */}
                <div className="flex items-center -space-x-2 mb-5">
                  <span className="w-9 h-9 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-[#0055DA] shadow-xs">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center text-emerald-600 shadow-xs">
                    <Bot className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-indigo-50 border-2 border-white flex items-center justify-center text-indigo-600 shadow-xs">
                    <Layers className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-amber-50 border-2 border-white flex items-center justify-center text-amber-600 shadow-xs">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-xl sm:text-2xl font-bold text-slate-950 leading-[1.15] tracking-tight mb-2">
                  Scale your
                  <br />
                  Digital{" "}
                  <em className="font-serif italic font-normal text-[#0055DA]">
                    Presence
                  </em>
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

      {/* TRUSTED BY MARQUEE (2x for seamless CSS loop, second track aria-hidden) */}
      <div className="border-b border-slate-200/60 bg-[#FEFEF3] py-8 md:py-10 relative overflow-hidden">
        <div className="text-center mb-4 px-4">
          <p className="text-sm sm:text-base font-bold tracking-widest text-[#111111] uppercase">
            Brands &amp; Products We Have Worked With
          </p>
        </div>
        <div className="relative flex max-w-[100vw] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#FEFEF3] via-[#FEFEF3]/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#FEFEF3] via-[#FEFEF3]/90 to-transparent z-10 pointer-events-none" />
          <div className="flex animate-marquee whitespace-nowrap items-center py-4">
            {[0, 1].map((pass) =>
              PARTNER_COMPANIES.map((company) => {
                let logoHeight = "h-10 sm:h-12 md:h-14";
                if (company.name === "Caldreplus") logoHeight = "h-12 sm:h-15 md:h-18";
                else if (company.name === "Naya-Job") logoHeight = "h-14 sm:h-18 md:h-22";
                return (
                  <div
                    key={`${pass}-${company.name}`}
                    aria-hidden={pass === 1 ? true : undefined}
                    className="mx-6 md:mx-10 flex items-center justify-center shrink-0 w-32 sm:w-40 md:w-48 h-16 sm:h-20 transition-all duration-300 select-none grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
                  >
                    <Image
                      src={company.logo}
                      alt={`${company.name} brand logo, V2 Labs Global client partner`}
                      width={180}
                      height={80}
                      loading="lazy"
                      style={{ width: "auto", height: "auto" }}
                      className={`${logoHeight} object-contain`}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* SECTION 1: INTRO */}
      <section className="py-10 md:py-14 relative bg-[#FEFEF3] overflow-hidden border-b border-slate-200/60">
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
                    ✓
                  </span>
                  <span className="text-slate-700 font-semibold text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <ServicesFanCarousel />
      </ScrollReveal>

      {/* VISUAL SHOWCASE: ENGINEERING IMPACT */}
      <ScrollReveal>
        <section className="py-10 md:py-14 bg-[#FEFEF3] relative overflow-hidden border-t border-slate-200/60">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
            <div className="flex-1 relative flex justify-center w-full max-w-[580px] lg:max-w-none">
              <AnimatedLaptopImage />
            </div>
            <div className="flex-1 w-full max-w-[580px] lg:max-w-none lg:pl-10">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] mb-6">
                Extend Your{" "}
                <AlternatingText italicLast>Engineering Impact</AlternatingText>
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
                      ✓
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900 mb-1">{item.title}</p>
                      <p className="text-[#111111] font-medium text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/services" className="inline-flex items-center gap-2 text-[#111111] font-bold text-lg hover:underline group">
                  Explore All Web &amp; Software Services <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* VISUAL SHOWCASE: DIGITAL DOMINANCE */}
      <ScrollReveal>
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
      </ScrollReveal>

      {/* SECTION 3: WHY CHOOSE V2 LABS GLOBAL */}
      <ScrollReveal>
        <WhyChooseUsSection />
      </ScrollReveal>

      {/* SECTION 4: OUR PROCESS */}
      <ScrollReveal>
        <section id="process" className="py-14 sm:py-20 bg-[#FEFEF3] border-t border-slate-200/60 relative overflow-hidden">
          <MouseTrackingAnimation />
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 bg-[#0055DA]/[0.08] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase text-[#0055DA] tracking-[0.18em] mb-4 border border-[#0055DA]/20">
                Agile Execution
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-950 tracking-tight leading-tight mb-4">
                Our Five-Step Software Development Process
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Every project moves through five structured stages from initial discovery to long-term support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="bg-white p-6 rounded-3xl border border-slate-200/70 shadow-sm flex flex-col justify-between">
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
      </ScrollReveal>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <ScrollReveal>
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
                <div
                  key={ind.name}
                  className="group relative h-64 md:h-80 overflow-hidden rounded-3xl bg-slate-200 shadow-lg"
                >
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
                    <p className="text-white font-bold text-sm md:text-xl uppercase tracking-wider">
                      {ind.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* LOCAL PRESENCE (Desktop Only) */}
      <ScrollReveal>
        <section className="hidden lg:block py-14 sm:py-20 bg-[#FEFEF3] border-t border-slate-200/80 text-slate-900 relative overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 bg-[#0055DA]/[0.08] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase text-[#0055DA] tracking-[0.18em] mb-4 border border-[#0055DA]/20">
                Local Presence &bull; Regional Reach
              </div>
              <p className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-950 tracking-tight leading-tight mb-4">
                Serving Businesses Across Mumbai and <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">Maharashtra</em>
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Headquartered in Mira Bhayandar, V2 Labs Global delivers custom software development, e-commerce engineering, and technical SEO across the Mumbai Metropolitan Region and pan-India.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-4">
              {[
                "Mira Bhayandar", "Bhayandar", "Kashimira", "Mira Road", "Vasai", "Virar",
                "Borivali", "Kandivali", "Malad", "Andheri", "Bandra", "Dadar",
                "Kurla", "Mumbai Central", "Grant Road", "Mahim", "Vapi", "Gujarat",
                "Thane", "Navi Mumbai", "Pune", "Nashik", "Maharashtra", "Pan India",
              ].map((loc) => (
                <div key={loc} className="bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3 text-center text-xs font-bold text-slate-800 hover:border-[#0055DA]/30 transition-colors">
                  📍 {loc}
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-sm text-slate-600">
                Looking for a software engineering partner in Mumbai?
              </p>
              <div className="flex gap-4">
                <Link href="/locations/mira-bhayandar" className="text-xs font-bold uppercase tracking-wider text-slate-900 hover:text-[#0055DA] transition-colors">
                  Mira Bhayandar Office Details &rarr;
                </Link>
                <Link href="/contact" className="text-xs font-bold uppercase tracking-wider text-[#0055DA] hover:text-[#0044B3] transition-colors">
                  Schedule a Live Software Consultation &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CLIENT TESTIMONIALS */}
      <ScrollReveal>
        <ClientTestimonials />
      </ScrollReveal>

      {/* SECTION 6: FAQ */}
      <ScrollReveal>
        <section id="info" className="py-16 sm:py-22 bg-[#FEFEF3] border-t border-slate-200/70 relative">
          <div className="max-w-[820px] mx-auto px-5 relative z-10 flex flex-col items-center">
            <div className="text-center mb-10">
              <p className="text-[#0055DA] font-extrabold uppercase text-xs tracking-[0.2em] mb-3">
                FAQ
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-slate-950 tracking-[-0.025em] leading-[1.1] mb-4">
                Frequently Asked{" "}
                <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">
                  Questions
                </em>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-[580px] mx-auto leading-relaxed font-medium">
                Clear answers about our development timelines, ERP and CRM capabilities, code ownership, and pricing.
              </p>
            </div>
            <HomeFaqAccordion items={HOME_FAQS} />
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 7: CALL TO ACTION */}
      <ScrollReveal>
        <section className="relative overflow-hidden bg-gradient-to-r from-[#1E6BFF] to-[#0055DA] text-white pt-10 sm:pt-12 lg:pt-10 pb-0">
          {/* Subtle technical blueprint lines matching CTA banner */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255, 255, 255, 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 1px, transparent 1px)",
              backgroundSize: "4.5rem 4.5rem",
            }}
          />

          <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Model Cutout anchored flush to bottom */}
              <div className="order-2 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start items-end self-end">
                <Image
                  src="/images/cta-model-cutout.png"
                  alt="V2 Labs Global software consultant welcoming new project inquiries"
                  width={682}
                  height={980}
                  loading="lazy"
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 380px"
                  className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[360px] h-auto object-contain object-bottom select-none drop-shadow-[0_18px_36px_rgba(0,25,85,0.28)]"
                />
              </div>

              {/* Right: Optimized Headline, Copy & Phone / Get a Quote CTA */}
              <div className="order-1 lg:order-2 lg:col-span-7 text-left pb-4 lg:pb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-black tracking-tight leading-[1.08] mb-4 text-white">
                  <span className="block text-white">Need a website or software?</span>
                  <span className="block mt-1 text-white">
                    We&apos;ll build it{" "}
                    <em className="font-serif italic font-normal tracking-normal pr-1 text-white">
                      today!
                    </em>
                  </span>
                </h2>

                <p className="text-blue-100 text-sm sm:text-base max-w-xl mb-8 leading-relaxed">
                  From high-converting Next.js websites and Shopify stores to AI workflow automations and custom ERP/CRM systems—launch faster with our Mumbai engineering team.
                </p>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <a
                    href="tel:+917021827910"
                    className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-bold text-lg sm:text-2xl tracking-tight transition-colors"
                  >
                    <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" />
                    <span>+91 70218 27910</span>
                  </a>

                  <span className="text-sm font-medium text-blue-100/90">Or</span>

                  <Link
                    href="/contact"
                    aria-label="Request a custom website or software development quote"
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-white hover:bg-slate-50 text-[#0055DA] font-bold text-sm rounded-xl shadow-[0_10px_25px_rgba(0,25,85,0.22)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Request a Project Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
