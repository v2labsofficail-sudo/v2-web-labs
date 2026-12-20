import React from "react";
import Link from "next/link";
import SpriteIcon from "@/components/SpriteIcon";

interface NodeItem {
  id: string;
  title: string;
  desc: string;
  iconId: string;
}

const LEFT_NODES: NodeItem[] = [
  {
    id: "speed",
    title: "Lightning-Fast Velocity",
    desc: "Next.js 16 & edge architecture. Sub-second load times.",
    iconId: "bolt",
  },
  {
    id: "security",
    title: "Enterprise Quality",
    desc: "Strict TypeScript, automated CI/CD & zero technical debt.",
    iconId: "shield",
  },
  {
    id: "slack",
    title: "Direct Engineering Access",
    desc: "Talk directly to senior lead engineers. No middlemen.",
    iconId: "users",
  },
  {
    id: "roi",
    title: "High-ROI Architecture",
    desc: "Engineered to convert visitors into paying customers.",
    iconId: "chart",
  },
];

const RIGHT_NODES: NodeItem[] = [
  {
    id: "ownership",
    title: "100% Code & IP Ownership",
    desc: "Full Git source code, Figma files & zero vendor lock-in.",
    iconId: "key",
  },
  {
    id: "sprints",
    title: "Predictable 2-Week Sprints",
    desc: "Clear milestones with working code shipped every Friday.",
    iconId: "sync",
  },
  {
    id: "pricing",
    title: "Transparent Fixed Pricing",
    desc: "One-time milestone contracts. Never surprise billable hours.",
    iconId: "wallet",
  },
  {
    id: "vitals",
    title: "98+ Core Web Vitals",
    desc: "Google PageSpeed green scores & SEO-first structure.",
    iconId: "pulse",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full py-16 sm:py-24 bg-[#FEFEF3] border-t border-slate-200/80 overflow-hidden text-slate-900"
    >
      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-xs mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0055DA]" />
            The V2 Standard
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Why Choose V2 Labs{" "}
            <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">Global</em>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A single, senior engineering hub built to eliminate agency drag and deliver production-grade results.
          </p>
        </div>

        {/* Unified responsive 3-column layout (single DOM pass for mobile + desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          {/* Center Hub (first on mobile, center column on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex flex-col items-center justify-center px-2">
            <div className="w-full max-w-[260px] lg:w-[240px] lg:h-[240px] rounded-3xl lg:rounded-full bg-white border-2 lg:border-4 border-slate-900 shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center text-center p-6 hover:border-[#0055DA] transition-colors">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0055DA] mb-1">
                V2 Labs Global
              </span>
              <p className="text-2xl font-black text-slate-900 tracking-tight leading-tight mb-3">
                Why Choose Us?
              </p>
              <Link
                href="/contact"
                aria-label="Talk to V2 Labs Global about your web or software project"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0055DA] hover:bg-[#0042AF] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <SpriteIcon id="arrow-right" className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Left 4 Nodes */}
          <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col gap-4">
            {LEFT_NODES.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs hover:border-[#0055DA]/50 transition-colors lg:text-right"
              >
                <div className="flex items-center lg:justify-end gap-3 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0055DA] flex items-center justify-center shrink-0 border border-blue-100 lg:order-2">
                    <SpriteIcon id={item.iconId} className="w-4 h-4" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm lg:order-1">{item.title}</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right 4 Nodes */}
          <div className="order-3 lg:order-3 lg:col-span-4 flex flex-col gap-4">
            {RIGHT_NODES.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs hover:border-[#0055DA]/50 transition-colors text-left"
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0055DA] flex items-center justify-center shrink-0 border border-blue-100">
                    <SpriteIcon id={item.iconId} className="w-4 h-4" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
