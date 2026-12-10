import React from "react";
import Link from "next/link";
import Image from "next/image";
import { buildFaqJsonLd, siteConfig } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import AlternatingText from "@/components/AlternatingText";
import OurServicesBanner from "@/components/OurServicesBanner";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import {
  AnimatedHubImage,
  AnimatedLaptopImage,
  DigitalDominanceShowcase,
  HeroFloatingPills,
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
      "V2 Labs Global is headquartered in Mira Bhayandar, Maharashtra, serving clients across Mumbai, Thane, and India. We build custom Next.js websites, WordPress platforms, and scalable web applications.",
  },
  {
    question: "What is the difference between custom ERP and CRM software?",
    answer:
      "CRM software manages leads, customer communication, and sales pipelines. ERP software runs internal operations like inventory, billing, procurement, and staff workflows without per-seat license fees.",
  },
  {
    question: "How long does it take to build a custom website or MVP?",
    answer:
      "A standard business website or MVP typically launches in two to four weeks. Complex e-commerce, ERP, or AI automation platforms follow milestone schedules agreed during discovery.",
  },
  {
    question: "Do I get full ownership of my website and software source code?",
    answer:
      "Yes, you retain 100% ownership of all custom source code, databases, and design files. Everything is delivered in your repositories with zero vendor lock-in.",
  },
  {
    question: "How does V2 Labs Global handle pricing and ongoing support?",
    answer:
      "We offer transparent milestone-based project pricing and optional monthly support retainers. Post-launch plans cover security patches, server monitoring, feature updates, and performance checks.",
  },
];

const CORE_SERVICE_CARDS = [
  {
    title: "Custom Website Development",
    badge: "🌐",
    description:
      "We build responsive websites using Next.js, React, TypeScript, and WordPress. Each site targets sub-second loads, clean semantic HTML, and strong Core Web Vitals.",
    links: [
      { label: "Custom Website Development in Mumbai", href: "/services/website-development" },
      { label: "Custom WordPress Engineering", href: "/services/wordpress-development" },
    ],
  },
  {
    title: "E-Commerce Website Development",
    badge: "🛍️",
    description:
      "We create high-converting online stores on Shopify and headless storefronts. Builds connect Indian payment gateways, shipping APIs, and live inventory sync.",
    links: [{ label: "Shopify & E-Commerce Development", href: "/services/shopify-development" }],
  },
  {
    title: "AI Automation Services",
    badge: "🤖",
    description:
      "We design AI automation workflows, WhatsApp assistants, and LLM tools. Teams use these systems to qualify leads, route tickets, and cut manual data entry.",
    links: [{ label: "AI Automation & Agent Solutions", href: "/services/ai-automation" }],
  },
  {
    title: "ERP Software Development",
    badge: "📊",
    description:
      "We engineer custom ERP software for billing, warehouse tracking, procurement, and staff workflows. You avoid recurring per-seat license fees as your company scales.",
    links: [{ label: "Custom ERP Software Development", href: "/services/erp-development" }],
  },
  {
    title: "CRM Development Services",
    badge: "🧩",
    description:
      "Our custom CRM systems organize customer records, sales pipelines, and automated follow-ups. Sales teams track deals cleanly without paying for bloated third-party seats.",
    links: [{ label: "Custom CRM Platform Development", href: "/services/crm-development" }],
  },
  {
    title: "SaaS & Custom Software Development",
    badge: "🚀",
    description:
      "We build multi-tenant SaaS MVPs, REST APIs, and role-based cloud dashboards. Founders launch reliable products in structured sprints with clean TypeScript codebases.",
    links: [{ label: "SaaS & MVP Product Engineering", href: "/services/saas-development" }],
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
  { name: "Food & Restaurants", image: "/industry_food.png", alt: "Food and restaurant software solutions" },
  { name: "Manufacturing", image: "/industry_manufacturing.png", alt: "Manufacturing ERP and automation systems" },
  { name: "Real Estate", image: "/industry_real_estate.png", alt: "Real estate websites and CRM portals" },
  { name: "Entertainment", image: "/industry_entertainment.png", alt: "Media and entertainment digital platforms" },
  {
    name: "Education",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=500",
    alt: "Education and e-learning web platforms",
  },
  { name: "Healthcare", image: "/industry_healthcare.png", alt: "Healthcare clinic and diagnostics software" },
  { name: "Fashion & Cosmetics", image: "/industry_fashion.png", alt: "Fashion and cosmetics e-commerce stores" },
  { name: "Finance & Investment", image: "/industry_finance.png", alt: "Finance and investment web applications" },
  { name: "AI & Automation", image: "/images/ai-automation-network.jpg", alt: "AI agents and workflow automation" },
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
        url: `${siteConfig.url}/services/shopify-development`,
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
    <div className="w-full relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-white -z-20 pointer-events-none" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden text-white pt-6 sm:pt-10 pb-14 sm:pb-18 lg:pb-20 select-none border-b border-white/10"
        style={{
          background:
            "radial-gradient(circle at 18% 25%, rgba(255, 255, 255, 0.18) 0%, transparent 48%), radial-gradient(circle at 85% 75%, rgba(0, 32, 110, 0.45) 0%, transparent 55%), #0055DA",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 1px, transparent 1px)",
            backgroundSize: "3.5rem 3.5rem",
          }}
        />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="order-1 lg:col-span-7 flex flex-col items-start text-left pt-0">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-white leading-[1.12] tracking-tight mb-4 drop-shadow-sm">
                <span className="block text-white">Web &amp; Software Development </span>
                <span className="inline-block mt-2 px-4 py-1.5 rounded-2xl bg-white text-black font-black shadow-[0_12px_28px_rgba(0,0,0,0.35)] border-2 border-black/10">
                  Company in Mumbai, India
                </span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl font-bold text-blue-100 mb-4 leading-snug max-w-2xl">
                Custom Websites, AI Automation, ERP &amp; CRM Software Built for Business Growth
              </p>

              <p className="text-blue-50 text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
                Based in Mira Bhayandar, V2 Labs Global engineers fast custom websites, Shopify stores, autonomous AI agents, and custom ERP and CRM platforms for businesses across Mumbai and India.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-black text-sm uppercase tracking-wider rounded-full shadow-[0_14px_30px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-300 border-2 border-white"
                >
                  <span>Schedule a Free Project Consultation</span>
                </Link>

                <Link
                  href="/plans"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-neutral-950 hover:bg-black text-white font-bold text-sm uppercase tracking-wider rounded-full border-2 border-neutral-900 hover:border-white/50 shadow-[0_10px_24px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Compare Development Plans &amp; Pricing</span>
                </Link>

                <a
                  href="https://wa.me/917021827910?text=Hi%20V2%20Labs%20Global,%20I%20would%20like%20to%20discuss%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-full border border-white/30 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="order-2 lg:col-span-5 relative flex justify-center lg:justify-end items-start mt-8 lg:mt-0 lg:-translate-y-6 xl:-translate-y-10">
              <div className="relative w-[280px] sm:w-[340px] lg:w-[400px] xl:w-[420px] aspect-[3/4] flex items-end justify-center select-none">
                <div className="relative z-10 w-full h-full flex items-end justify-center overflow-visible pointer-events-none">
                  <Image
                    src="/images/hero_model_v2_transparent.png"
                    alt="V2 Labs Global Web and Software Engineering Team in Mumbai"
                    width={896}
                    height={1200}
                    priority
                    className="w-full h-full object-contain object-bottom select-none drop-shadow-[0_20px_35px_rgba(0,0,0,0.35)]"
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 420px"
                  />
                </div>
                <HeroFloatingPills />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTRO */}
      <section className="py-10 md:py-14 relative bg-white overflow-hidden border-b border-slate-100">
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
        <OurServicesBanner />
      </ScrollReveal>

      {/* SECTION 2: SERVICES */}
      <ScrollReveal>
        <section className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/60 relative overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 bg-[#0055DA]/[0.08] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase text-[#0055DA] tracking-[0.18em] mb-4 border border-[#0055DA]/20">
                End-To-End Tech Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-950 tracking-tight leading-tight mb-4">
                Web, E-Commerce, AI, ERP, and CRM Development Services
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                We deliver full-cycle web platforms, e-commerce stores, AI workflow automations, and custom enterprise tools built for measurable business outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {CORE_SERVICE_CARDS.map((service) => (
                <article
                  key={service.title}
                  className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#0055DA]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#0055DA]/10 text-[#0055DA] flex items-center justify-center font-black text-xl mb-5" aria-hidden="true">
                      {service.badge}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {service.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0055DA] uppercase tracking-wider hover:underline"
                      >
                        {lnk.label} &rarr;
                      </Link>
                    ))}
                  </div>
                </article>
              ))}

              <article className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#0055DA]/30 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="w-12 h-12 rounded-2xl bg-[#0055DA]/10 text-[#0055DA] flex items-center justify-center font-black text-xl mb-5" aria-hidden="true">
                      📈
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">
                      SEO &amp; Digital Growth
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Improve organic visibility across Google Search and local Map Packs with technical SEO audits, schema markup, and structured content built for Mumbai and India markets.
                    </p>
                  </div>
                  <Link
                    href="/services/seo-services"
                    className="inline-flex px-8 py-3.5 bg-[#0055DA] hover:bg-[#0047C2] text-white font-bold text-sm uppercase tracking-wider rounded-full shrink-0 shadow-md transition-all"
                  >
                    Technical SEO &amp; Local Growth &rarr;
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* VISUAL SHOWCASE: ENGINEERING IMPACT */}
      <ScrollReveal>
        <section className="py-10 md:py-14 bg-white relative overflow-hidden border-t border-slate-100">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
            <div className="flex-1 relative flex justify-center w-full max-w-[580px] lg:max-w-none">
              <AnimatedLaptopImage />
            </div>
            <div className="flex-1 w-full max-w-[580px] lg:max-w-none lg:pl-10">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] mb-6">
                Extend Your{" "}
                <AlternatingText>Engineering Impact</AlternatingText>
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
                  Explore All Engineering Capabilities <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* VISUAL SHOWCASE: DIGITAL DOMINANCE */}
      <ScrollReveal>
        <section className="py-10 md:py-14 bg-white text-slate-900 overflow-hidden border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8 md:mb-10">
              <p className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tighter uppercase font-Outfit text-slate-900">
                Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055DA] to-[#0284C7]">Dominance.</span>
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
        <section id="process" className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/60 relative overflow-hidden">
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

      {/* TRUSTED BY MARQUEE (2x for seamless CSS loop, second track aria-hidden) */}
      <div className="border-y border-slate-100 bg-white py-8 md:py-10 relative overflow-hidden">
        <div className="text-center mb-4 px-4">
          <p className="text-sm sm:text-base font-bold tracking-widest text-[#111111] uppercase">
            Brands &amp; Products We Have Worked With
          </p>
        </div>
        <div className="relative flex max-w-[100vw] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white via-white/90 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white via-white/90 to-transparent z-10 pointer-events-none" />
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
                      alt={pass === 0 ? `${company.name} logo` : ""}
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

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <ScrollReveal>
        <section id="industries" className="py-10 md:py-14 bg-white px-4 md:px-12 lg:px-24 border-t border-slate-100">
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
                    <h3 className="text-white font-bold text-sm md:text-xl uppercase tracking-wider">
                      {ind.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* LOCAL PRESENCE */}
      <ScrollReveal>
        <section className="py-14 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase text-blue-200 tracking-[0.18em] mb-4 border border-white/20">
                Local Presence &bull; Regional Reach
              </div>
              <p className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-white tracking-tight leading-tight mb-4">
                Serving Businesses Across Mumbai and Maharashtra
              </p>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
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
                <div key={loc} className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-center text-xs font-bold text-slate-200">
                  📍 {loc}
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-sm text-slate-300">
                Looking for a software engineering partner in Mumbai?
              </p>
              <div className="flex gap-4">
                <Link href="/locations/mira-bhayandar" className="text-xs font-bold uppercase tracking-wider text-white hover:text-blue-300 transition-colors">
                  Mira Bhayandar Office Details &rarr;
                </Link>
                <Link href="/request-a-demo" className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] hover:text-white transition-colors">
                  Request a Live Product Walkthrough &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 6: FAQ */}
      <ScrollReveal>
        <section id="info" className="py-14 md:py-20 bg-white border border-slate-200/80 shadow-sm my-10 md:my-14 rounded-[40px] relative mx-4 md:mx-10">
          <div className="max-w-[850px] mx-auto px-5 relative z-10 flex flex-col items-center">
            <div className="text-center mb-8">
              <p className="text-[#111111] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-3">
                FAQ
              </p>
              <h2 className="text-[2.2rem] lg:text-[2.8rem] font-extrabold text-[#0F172A] tracking-tight leading-tight mb-4">
                Frequently Asked <AlternatingText>Questions</AlternatingText>
              </h2>
              <p className="text-[1.05rem] text-[#111111] max-w-[620px] mx-auto leading-[1.6]">
                Clear answers about our development timelines, ERP and CRM capabilities, code ownership, and pricing.
              </p>
            </div>
            <HomeFaqAccordion items={HOME_FAQS} />
          </div>
        </section>
      </ScrollReveal>

      {/* SECTION 7: CALL TO ACTION */}
      <ScrollReveal>
        <section className="py-14 sm:py-20 bg-gradient-to-r from-[#0055DA] to-[#003899] text-white text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight leading-tight mb-4">
              Start Your Web or Software Project Today
            </h2>
            <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Need a fast website, e-commerce storefront, AI workflow, or custom ERP/CRM system? Reach our Mira Bhayandar team at contact@v2labsglobal.com or +91 7021827910.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-slate-950 hover:bg-neutral-100 font-black text-sm uppercase tracking-wider rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Get Your Custom Project Quote
              </Link>
              <Link
                href="/plans"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-sm uppercase tracking-wider rounded-full transition-transform hover:-translate-y-0.5"
              >
                View Retainers &amp; Project Packages
              </Link>
              <a
                href="https://wa.me/917021827910"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider rounded-full transition-transform hover:-translate-y-0.5"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
