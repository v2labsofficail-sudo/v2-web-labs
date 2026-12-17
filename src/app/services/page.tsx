"use client";

import { useState, useEffect } from "react";
import AlternatingText from "@/components/AlternatingText";
import Link from "next/link";
import { serviceItems, pricingCategories } from "@/lib/site-data";
import ScrollReveal from "@/components/ScrollReveal";
import PricingTiersGrid from "@/components/PricingTiersGrid";
import { 
  Globe, 
  Cpu, 
  Palette, 
  Database, 
  Layers, 
  Video, 
  Target,
  ArrowRight,
  Sparkles,
  ShoppingCart,
  PenTool
} from "lucide-react";

// Mapping of service slugs to professional Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-platform": Globe,
  "ai-automation": Cpu,
  "ui-ux-brand": Palette,
  "erp-crm": Database,
  "saas-product": Layers,
  "video-motion": Video,
  "digital-marketing": Target,
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("web-development");
  const [activePlanIdx, setActivePlanIdx] = useState(1);

  // Track active card on mobile horizontal scroll
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    const maxScrollLeft = scrollWidth - clientWidth;
    if (maxScrollLeft <= 0) return;
    const newIndex = Math.round((scrollLeft / maxScrollLeft) * 2);
    if (newIndex >= 0 && newIndex <= 2) {
      setActivePlanIdx(newIndex);
    }
  };

  // Scroll mobile carousel programmatically when dot indicator is clicked
  const scrollToCard = (idx: number) => {
    const el = document.getElementById(`service-card-${activeTab}-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      setActivePlanIdx(idx);
    }
  };

  useEffect(() => {
    setActivePlanIdx(1);
    
    // Automatically center the "Popular" plan on mobile viewports on tab switch
    setTimeout(() => {
      const el = document.getElementById(`service-card-${activeTab}-1`);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
      }
    }, 100);
  }, [activeTab]);


  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900">
      {/* Hero Section */}
      <ScrollReveal>
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-12">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#0055DA] mb-4">
            Service Hub
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none max-w-4xl text-slate-950">
            Growth services built for product teams that need <AlternatingText italicLast>speed, clarity, and revenue impact.</AlternatingText>
          </h1>
          <p className="mt-6 max-w-3xl text-slate-700 text-base sm:text-lg leading-8 font-medium">
            V2Labs Global helps companies launch and scale with search-friendly websites,
            AI systems, branding, ERP CRM platforms, SaaS products, and digital marketing.
            Use this page as the central SEO hub for every core capability.
          </p>
        </section>
      </ScrollReveal>

      {/* Services Grid Section */}
      <ScrollReveal>
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((service) => {
              const IconComponent = iconMap[service.slug] || Sparkles;

              return (
                <article
                  key={service.slug}
                  className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_55px_rgba(0,85,218,0.08)] hover:border-[#0055DA]/20 group relative overflow-hidden flex flex-col justify-between min-h-[320px] gpu-accelerated"
                >
                  {/* Hover Effects */}
                  <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#0055DA] to-[#0044B3] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -inset-24 bg-[radial-gradient(circle_at_center,rgba(0,85,218,0.03)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Badge and Title */}
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 text-slate-700 group-hover:bg-[#0055DA]/10 group-hover:text-[#0055DA] transition-colors duration-300 shadow-sm border border-slate-200/20">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-500 group-hover:text-[#0055DA] transition-colors duration-300">
                          {service.navLabel}
                        </span>
                      </div>

                      <h2 className="text-2xl font-black tracking-tight text-slate-900 mb-3.5 font-poppins group-hover:text-slate-950 transition-colors">
                        {service.title}
                      </h2>

                      <p className="text-slate-600 leading-relaxed text-sm font-semibold mb-5">
                        {service.summary}
                      </p>
                    </div>

                    {/* Highlight Tags or Connected Sub-Services */}
                    {service.subServices && service.subServices.length > 0 ? (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.subServices.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="px-3 py-1 text-xs font-extrabold bg-[#0055DA]/[0.07] text-[#0055DA] hover:bg-[#0055DA] hover:text-white rounded-lg transition-colors duration-200 border border-[#0055DA]/15"
                          >
                            {sub.name} &rarr;
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs font-extrabold bg-slate-100 text-slate-600 rounded-lg group-hover:bg-[#0055DA]/5 group-hover:text-[#0055DA] transition-colors duration-300 border border-slate-200/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions footer */}
                  <div className="relative z-10 pt-5 border-t border-slate-100 flex items-center justify-between shrink-0">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1 text-sm font-black text-slate-900 group-hover:text-[#0055DA] transition-colors"
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href={`/blog/category/${service.blogCategory}`}
                      className="text-xs font-extrabold uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-colors"
                    >
                      Insights
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Interactive One-Time Project Plans Section */}
      <ScrollReveal>
        <section className="max-w-6xl mx-auto px-6 pb-28 border-t border-slate-200/70 pt-20">
          <div className="text-center mb-12">
            <p className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#0055DA] mb-3">
              One-Time Project Packages
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-950 mb-4">
              Transparent Plans Tailored{" "}
              <span className="block sm:inline">
                for Your{" "}
                <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">
                  Scale
                </em>
              </span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-600 text-sm sm:text-base font-medium">
              Clear one-time project pricing with 100% source code ownership — starting from ₹2,999 one-time.
            </p>
          </div>

          {/* Interactive Categories Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
              {pricingCategories.map((category) => {
                const isActive = activeTab === category.id;
                const TabIcon = category.id === "web-development" ? Globe : 
                                category.id === "branding" ? PenTool :
                                category.id === "ecommerce" ? ShoppingCart : Database;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveTab(category.id)}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#0055DA] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                    }`}
                  >
                    <TabIcon className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Description */}
          <div className="text-center mb-10">
            {pricingCategories.map((category) => {
              if (category.id !== activeTab) return null;
              return (
                <div key={category.id}>
                  <p className="text-slate-500 text-sm font-medium max-w-xl mx-auto">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 3-Column Tiers Grid */}
          {pricingCategories.map((category) => {
            if (category.id !== activeTab) return null;

            return (
              <PricingTiersGrid
                key={category.id}
                category={category}
                activePlanIdx={activePlanIdx}
                onScroll={handleScroll}
                onSelectDot={scrollToCard}
                cardIdPrefix="service-card"
              />
            );
          })}
        </section>
      </ScrollReveal>
    </div>
  );
}
