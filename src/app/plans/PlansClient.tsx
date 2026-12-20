"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlternatingText from "@/components/AlternatingText";
import PricingTiersGrid from "@/components/PricingTiersGrid";
import SpriteIcon from "@/components/SpriteIcon";
import WhatsAppButton from "@/components/WhatsAppButton";
import { trackEvent } from "@/lib/analytics";
import { pricingCategories } from "@/lib/site-data";
import {
  Globe,
  ShoppingCart,
  Database,
  ArrowRight,
  Star,
  Zap,
  Smartphone,
  ShieldCheck,
  PenTool,
  FileText,
  Image as ImageIcon,
  Play,
  Users,
  TrendingUp,
  CreditCard,
  Box,
  Truck,
  BarChart,
  UserCheck,
  Cpu,
  Sparkles,
} from "lucide-react";

// Dynamic content for categories matching the user's mockups
const categoryMetadata: Record<
  string,
  {
    tag: string;
    title: string;
    subtitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    trustItems: { label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[];
  }
> = {
  "web-development": {
    tag: "Website Development",
    title: "Choose the Right Website for Your Business",
    subtitle: "Modern Websites That Build Trust & Generate Leads",
    ctaTitle: "Ready to Launch Your Business Online?",
    ctaSubtitle: "Let's build a modern, fast and high-converting website for your business.",
    ctaButton: "Book Free Consultation",
    trustItems: [
      { label: "Trusted by", sub: "Growing Businesses", icon: Star },
      { label: "Fast", sub: "Delivery", icon: Zap },
      { label: "100% Mobile", sub: "Responsive", icon: Smartphone },
      { label: "Secure &", sub: "Reliable", icon: ShieldCheck },
    ],
  },
  branding: {
    tag: "O to Hero Branding Package",
    title: "From 0 to Hero. We Build Your Brand, You Build Your Empire.",
    subtitle: "Everything your new startup needs to launch, grow & stand out.",
    ctaTitle: "Your Startup. Our Strategy. Unlimited Possibilities.",
    ctaSubtitle: "From scratch to success, we are with you at every step of your journey.",
    ctaButton: "Start Your Brand Journey",
    trustItems: [
      { label: "Brand Logo", sub: "& Identity", icon: PenTool },
      { label: "Business", sub: "Stationery", icon: FileText },
      { label: "Social Media", sub: "Designs", icon: ImageIcon },
      { label: "Promo", sub: "Videos", icon: Play },
      { label: "Website", sub: "Design", icon: Globe },
      { label: "Social Media", sub: "Management", icon: Users },
      { label: "Growth", sub: "Strategy", icon: TrendingUp },
    ],
  },
  ecommerce: {
    tag: "E-Commerce Development",
    title: "Launch Your Online Store Like a Premium Brand",
    subtitle: "Sell More. Manage Easily. Grow Faster.",
    ctaTitle: "Ready to Start Selling Online?",
    ctaSubtitle: "We build powerful e-commerce stores that help you grow your brand and increase sales.",
    ctaButton: "Build My Store",
    trustItems: [
      { label: "Secure", sub: "Online Store", icon: ShieldCheck },
      { label: "Online", sub: "Payments", icon: CreditCard },
      { label: "Inventory", sub: "Management", icon: Box },
      { label: "Fast Order", sub: "Processing", icon: Truck },
    ],
  },
  "erp-crm": {
    tag: "ERP & CRM Solutions",
    title: "Smart Business Management Starts Here",
    subtitle: "Automate Operations • Manage Customers • Grow Faster",
    ctaTitle: "Transform Your Business with Smart ERP & CRM",
    ctaSubtitle: "Let's build a smarter future for your business operations.",
    ctaButton: "Book Free Demo",
    trustItems: [
      { label: "Business", sub: "Analytics", icon: BarChart },
      { label: "Customer", sub: "Management", icon: UserCheck },
      { label: "Inventory", sub: "Operations", icon: Box },
      { label: "Workflow", sub: "Automation", icon: Cpu },
    ],
  },
};

export default function PlansClient({ activeTab }: { activeTab: string }) {
  const currentMeta = categoryMetadata[activeTab] || categoryMetadata["web-development"];
  const [activePlanIdx, setActivePlanIdx] = useState(1);

  // Track active card on mobile horizontal scroll
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    // Calculate total scroll range and map scroll position to index
    const maxScrollLeft = scrollWidth - clientWidth;
    if (maxScrollLeft <= 0) return;
    const newIndex = Math.round((scrollLeft / maxScrollLeft) * 2);
    if (newIndex >= 0 && newIndex <= 2) {
      setActivePlanIdx(newIndex);
    }
  };

  // Scroll mobile carousel programmatically when dot indicator is clicked
  const scrollToCard = (idx: number) => {
    const el = document.getElementById(`card-${activeTab}-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      setActivePlanIdx(idx);
    }
  };

  useEffect(() => {
    setActivePlanIdx(1);

    // Automatically center the "Popular" plan on mobile viewports on tab switch
    const timer = setTimeout(() => {
      const el = document.getElementById(`card-${activeTab}-1`);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 pb-20 pt-28">
      {/* Top Banner Grid */}
      <section className="max-w-6xl mx-auto px-6 mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0055DA]/[0.02] rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#2A2A2A]/[0.01] rounded-full blur-[80px] pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 select-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0055DA]/10 text-[#0055DA] rounded-full text-xs font-black uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              {currentMeta.tag}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-black text-slate-950 tracking-tight leading-[1.1] mb-6 font-Outfit">
              {(() => {
                const parts = currentMeta.title.trim().split(/\s+/);
                if (parts.length <= 1) return currentMeta.title;
                const lastWord = parts.pop();
                return (
                  <>
                    {parts.join(" ")}{" "}
                    <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">
                      {lastWord}
                    </em>
                  </>
                );
              })()}
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-bold font-Outfit mb-8">
              {currentMeta.subtitle}
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#tiers-section"
                className="px-6 py-3 bg-[#0055DA] hover:bg-[#0044B3] text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-[#0055DA]/15 cursor-pointer uppercase tracking-wider"
              >
                View Plans
              </a>
              <WhatsAppButton
                label="WhatsApp Us"
                message={`Hi V2 Labs Global, I'd like to discuss ${currentMeta.tag} pricing plans.`}
                location={`plans_hero_${activeTab}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-xl font-bold text-sm transition-all shadow-sm uppercase tracking-wider"
              />
              <Link
                href="/contact"
                onClick={() => trackEvent("cta_click", { location: `plans_hero_${activeTab}`, label: "Contact Us" })}
                className="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:text-[#0055DA] hover:border-[#0055DA]/20 rounded-xl font-bold text-sm transition-all shadow-sm cursor-pointer uppercase tracking-wider"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Hero Visual Mockup */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative w-full aspect-[4/3] rounded-3xl bg-slate-100/50 border border-slate-200/60 p-6 shadow-sm overflow-hidden flex items-center justify-center">
              <div className="absolute -inset-2 bg-[radial-gradient(circle_at_center,rgba(0,85,218,0.04)_0%,transparent_70%)] pointer-events-none" />

              {/* Dynamic Mockup Graphic */}
              {activeTab === "web-development" && (
                <div className="w-full h-full flex flex-col justify-between relative z-10 animate-fadeIn">
                  <div className="w-full bg-white rounded-xl border border-slate-200/80 shadow-sm p-3 flex items-center gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    <div className="h-4 bg-slate-100 rounded-md flex-1 ml-4" />
                  </div>
                  <div className="flex-1 flex gap-4 mt-4 overflow-hidden">
                    <div className="flex-1 bg-white rounded-2xl border border-slate-200/60 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="h-4 w-2/3 bg-slate-100 rounded-md" />
                        <div className="h-3 w-full bg-slate-100/60 rounded-md" />
                        <div className="h-3 w-4/5 bg-slate-100/60 rounded-md" />
                      </div>
                      <div className="h-8 bg-[#0055DA]/10 rounded-xl w-full" />
                    </div>
                    <div className="w-24 bg-white rounded-2xl border border-slate-200/60 p-3 shadow-sm flex flex-col gap-3 items-center shrink-0">
                      <div className="w-8 h-8 rounded-full bg-slate-100" />
                      <div className="w-8 h-8 rounded-full bg-slate-100" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "branding" && (
                <div className="w-full h-full grid grid-cols-3 gap-3 relative z-10 animate-fadeIn">
                  <div className="bg-white rounded-2xl border border-slate-200/60 p-3 shadow-sm flex flex-col items-center justify-center gap-2">
                    <PenTool className="w-8 h-8 text-[#0055DA]" />
                    <span className="text-[10px] font-black text-slate-500 uppercase">Logo Art</span>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200/60 p-3 shadow-sm flex flex-col items-center justify-center gap-2">
                    <ImageIcon className="w-8 h-8 text-indigo-500" />
                    <span className="text-[10px] font-black text-slate-500 uppercase">Graphics</span>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200/60 p-3 shadow-sm flex flex-col items-center justify-center gap-2">
                    <Play className="w-8 h-8 text-rose-500" />
                    <span className="text-[10px] font-black text-slate-500 uppercase">Video</span>
                  </div>
                  <div className="col-span-3 bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="h-3 bg-slate-100 rounded-md w-1/3" />
                      <div className="h-2 bg-slate-100/65 rounded-md w-full" />
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-sky-100" />
                      <div className="w-6 h-6 rounded-full bg-purple-100" />
                      <div className="w-6 h-6 rounded-full bg-rose-100" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "ecommerce" && (
                <div className="w-full h-full flex flex-col gap-4 relative z-10 animate-fadeIn">
                  <div className="bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0055DA]/10 flex items-center justify-center text-[#0055DA]">
                        <ShoppingCart className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-800 uppercase leading-none">Luxury Bag</p>
                        <p className="text-[10px] font-bold text-slate-400">₹9,999</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black uppercase">Active</span>
                  </div>
                  <div className="flex-1 bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="h-3.5 bg-slate-100 rounded-md w-2/3" />
                      <div className="h-2.5 bg-slate-100/70 rounded-md w-full" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 bg-slate-100 rounded-xl flex-1" />
                      <div className="h-8 bg-[#0055DA] text-white rounded-xl px-4 flex items-center justify-center text-xs font-black">Pay</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "erp-crm" && (
                <div className="w-full h-full flex flex-col gap-4 relative z-10 animate-fadeIn">
                  <div className="grid grid-cols-2 gap-4 shrink-0">
                    <div className="bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Total Leads</span>
                        <p className="text-lg font-black text-slate-800 mt-1">2,458</p>
                      </div>
                      <span className="text-xs font-black text-green-500">+28.6%</span>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Conversions</span>
                        <p className="text-lg font-black text-slate-800 mt-1">368</p>
                      </div>
                      <span className="text-xs font-black text-[#0055DA]">+12.4%</span>
                    </div>
                  </div>
                  <div className="flex-1 bg-white rounded-2xl border border-slate-200/60 p-4 shadow-sm flex flex-col justify-between">
                    <div className="h-3 bg-slate-100 rounded-md w-1/4 mb-4" />
                    <div className="flex-1 flex items-end gap-1.5 h-16 pt-2">
                      <div className="h-6 w-full bg-slate-100 rounded-md" />
                      <div className="h-10 w-full bg-slate-100 rounded-md" />
                      <div className="h-8 w-full bg-slate-100 rounded-md" />
                      <div className="h-14 w-full bg-[#0055DA]/20 rounded-md" />
                      <div className="h-16 w-full bg-[#0055DA] rounded-md" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Selector Navigation */}
      <section className="max-w-6xl mx-auto px-6 mb-16 relative z-20">
        <div className="flex justify-center">
          <div className="flex flex-wrap md:flex-nowrap p-1.5 bg-white rounded-2xl border border-slate-200/80 shadow-sm max-w-3xl justify-center gap-1.5">
            {pricingCategories.map((category) => {
              const isActive = activeTab === category.id;
              const TabIcon =
                category.id === "web-development"
                  ? Globe
                  : category.id === "branding"
                  ? PenTool
                  : category.id === "ecommerce"
                  ? ShoppingCart
                  : Database;

              return (
                <Link
                  key={category.id}
                  href={`/plans/${category.id}`}
                  className={`flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#0055DA] text-white shadow-[0_6px_25px_rgba(0,85,218,0.2)] border border-[#0055DA]/10 scale-[1.02]"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <TabIcon className={`w-4 h-4 transition-transform duration-300 ${isActive ? "scale-110" : ""}`} />
                  {category.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Description Banner */}
      <section className="max-w-4xl mx-auto px-6 text-center mb-16 animate-fadeIn">
        <h2 className="text-2xl font-black text-slate-900 mb-2 font-Outfit">
          Explore Our {currentMeta.tag} Plans
        </h2>
        <p className="text-slate-500 text-sm font-semibold max-w-xl mx-auto">
          {pricingCategories.find((c) => c.id === activeTab)?.description}
        </p>
      </section>

      {/* Tiers Plans Cards Grid */}
      <section id="tiers-section" className="max-w-6xl mx-auto px-6 mb-24 relative z-10 scroll-mt-24">
        {pricingCategories.map((category) => {
          if (category.id !== activeTab) return null;

          return (
            <PricingTiersGrid
              key={category.id}
              category={category}
              activePlanIdx={activePlanIdx}
              onScroll={handleScroll}
              onSelectDot={scrollToCard}
              cardIdPrefix="card"
            />
          );
        })}
      </section>

      {/* Trust Badges Bar */}
      <section className="max-w-6xl mx-auto px-6 mb-24 relative z-10 select-none">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200/60 px-8 py-6 shadow-[0_8px_30px_rgba(15,23,42,0.01)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {currentMeta.trustItems.map((item, index) => {
              const TrustIcon = item.icon;
              return (
                <div
                  key={index}
                  className={`flex items-center justify-center gap-3.5 p-3 md:p-0 ${
                    index > 0 ? "pt-6 md:pt-0" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-[#0055DA]">
                    <TrustIcon className="w-5 h-5" />
                  </div>
                  <div className="text-left leading-none">
                    <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                      {item.label}
                    </span>
                    <p className="text-xs font-black text-slate-850 mt-1 uppercase tracking-wider font-Outfit">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action bottom card */}
      <section className="max-w-6xl mx-auto px-6 relative z-10 select-none">
        <div className="max-w-5xl mx-auto rounded-3xl bg-white text-slate-900 p-8 sm:p-12 relative overflow-hidden shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-200/80">
          {/* Background elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,85,218,0.04)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative z-10 text-center md:text-left max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 font-Outfit leading-tight text-slate-950">
              {currentMeta.ctaTitle}
            </h2>
            <p className="text-slate-600 text-sm font-semibold mb-2">
              {currentMeta.ctaSubtitle}
            </p>
            <div className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest mt-4">
              Official: www.v2labsglobal.com
            </div>
          </div>

            <div className="relative z-10 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#0055DA] hover:bg-[#0044B3] text-white rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#0055DA]/20 hover:scale-[1.02]"
              >
                {currentMeta.ctaButton}
                <SpriteIcon id="arrow-right" className="w-4 h-4" />
              </Link>
            </div>
          </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 mt-14 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">
              Who Our {currentMeta.tag} Plans Are Built For
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Every tier is structured for businesses in Mumbai, across India, and globally that prefer transparent fixed one-time project fees over unpredictable agency retainers.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li><strong>Starter Tier:</strong> Ideal for first-time launches needing fast turnaround, clean mobile UX, and instant WhatsApp or checkout capture.</li>
              <li><strong>Growth / Business Tier:</strong> Built for growing teams focused on SEO speed, richer catalog or CMS workflows, and higher conversion rates.</li>
              <li><strong>Enterprise / Premium Tier:</strong> Tailored for multi-category catalogs, custom ERP/Tally sync, GST invoicing, and dedicated engineering SLAs.</li>
            </ul>
          </div>

          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">
              How One-Time Pricing &amp; Delivery Works
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Listed prices cover design, engineering, technical SEO baseline, and launch support as a single fixed project fee. Domain registration, third-party hosting, or Shopify/SaaS platform subscriptions remain directly in your account.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 v2-card-sm leading-relaxed">
              <strong>Delivery &amp; Proof Points:</strong> 5-stage sprint process (Discovery, UI/UX, Build, QA &amp; Tracking, Handover) with [CLIENT RESULT: e.g., page load speed &amp; conversion improvement]. Full source code and store assets transfer to you upon completion.
            </p>
          </div>
        </div>

        <div className="v2-card">
          <h2 className="text-xl font-black text-slate-950 mb-4">
            {currentMeta.tag} Pricing &amp; Scope FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {[
              {
                q: "Are there any recurring monthly fees payable to V2 Labs Global?",
                a: "No. All plans listed here are fixed one-time project fees. Optional post-launch maintenance retainers are strictly opt-in.",
              },
              {
                q: "What tech stack is used across your packages?",
                a: "Depending on the plan, we build with Next.js, React, TypeScript, Tailwind CSS, Shopify 2.0 Liquid, WordPress/WooCommerce, and PostgreSQL.",
              },
              {
                q: "Can we upgrade from Starter to Growth or Enterprise later?",
                a: "Yes. Because you own the codebase and store configuration, you can expand pages, SKU limits, or ERP/CRM integrations anytime.",
              },
              {
                q: "Are GST and payment gateway integrations included?",
                a: "Yes. E-Commerce and ERP tiers support Razorpay, Cashfree, UPI, Shiprocket logistics, and automated GST tax invoicing.",
              },
              {
                q: "How do we start once we pick a plan?",
                a: "Select your plan button to open our scoped inquiry form or message us on WhatsApp (+91 70218 27910) for a fixed milestone timeline.",
              },
              {
                q: "Do you work with international clients outside India?",
                a: "Yes. We quote international projects in USD, EUR, GBP, or AED with fixed milestone scopes, NDAs on request, and full source-code handover.",
              },
            ].map((faq) => (
              <div key={faq.q} className="v2-card-sm">
                <h3 className="font-bold text-slate-950 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="v2-card">
          <h2 className="text-xl font-black text-slate-950 mb-3">
            Choosing the Right {currentMeta.tag} Architecture &amp; Tech Stack
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Selecting the wrong platform early leads to expensive rebuilds six months later. Our engineers match the stack directly to your catalog size, team workflow, and 24-month growth targets: Next.js 16 and React 19 for sub-second Core Web Vitals and SEO authority, Shopify 2.0 Liquid for rapid D2C merchandising and checkout conversion, WordPress and WooCommerce for editorial-heavy teams, and Node.js with PostgreSQL for custom portals, GST invoicing, and real-time ERP inventory synchronization.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Every package includes mobile-first QA testing, clean semantic HTML, SSL encryption, Google Analytics 4 conversion event tracking, and direct engineering handover. If your requirements span multiple categories—such as combining a Shopify store with a custom ERP inventory module or AI WhatsApp lead bot—let us know during scoping so we can combine deliverables into a single fixed milestone quote.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Whether you are launching your first online catalog with our ₹4,999 E-Commerce Starter Store or scaling multi-warehouse B2B and D2C fulfillment on our ₹19,999 Enterprise Store tier, our Mumbai team delivers production-tested checkout flows, clean URL architecture, fast mobile product filtering, and verified transactional emails ready for paid and organic traffic from day one.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Every store handover also includes admin video walkthroughs, product upload CSV templates, shipping zone configuration, GST tax slab setup, clean sitemaps, and post-launch QA verification across desktop and mobile browsers—ensuring your operations team can manage daily orders, refunds, and inventory updates confidently without ongoing developer dependency or surprise retainer fees.
          </p>
        </div>
      </section>
    </div>
  );
}
