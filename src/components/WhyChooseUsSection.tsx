"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  MessageSquare,
  TrendingUp,
  GitBranch,
  Clock,
  Sparkles,
  Gauge,
  ArrowRight,
} from "lucide-react";

interface NodeItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LEFT_NODES: NodeItem[] = [
  {
    id: "speed",
    title: "Lightning-Fast Velocity",
    desc: "Next.js 16 & edge architecture. Sub-second load times.",
    icon: Zap,
  },
  {
    id: "security",
    title: "Enterprise Quality",
    desc: "Strict TypeScript, automated CI/CD & zero technical debt.",
    icon: ShieldCheck,
  },
  {
    id: "slack",
    title: "Direct Slack Access",
    desc: "Talk directly to senior lead engineers. No middlemen.",
    icon: MessageSquare,
  },
  {
    id: "roi",
    title: "High-ROI Architecture",
    desc: "Engineered to convert visitors into paying customers.",
    icon: TrendingUp,
  },
];

const RIGHT_NODES: NodeItem[] = [
  {
    id: "ownership",
    title: "100% Code & IP Ownership",
    desc: "Full Git source code, Figma files & zero vendor lock-in.",
    icon: GitBranch,
  },
  {
    id: "sprints",
    title: "Predictable 2-Week Sprints",
    desc: "Clear milestones with working code shipped every Friday.",
    icon: Clock,
  },
  {
    id: "pricing",
    title: "Transparent Fixed Pricing",
    desc: "Milestone-based contracts. Never surprise billable hours.",
    icon: Sparkles,
  },
  {
    id: "vitals",
    title: "98+ Core Web Vitals",
    desc: "Google PageSpeed green scores & SEO-first structure.",
    icon: Gauge,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full py-16 sm:py-24 bg-[#FEFEF3] border-t border-slate-200/80 overflow-hidden text-slate-900 select-none"
    >
      {/* Crisp subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #E2E8F0 1px, transparent 1px),
            linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)
          `,
          backgroundSize: "3.5rem 3.5rem",
          maskImage: "radial-gradient(ellipse 65% 55% at 50% 50%, #000 60%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 65% 55% at 50% 50%, #000 60%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-xs mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0055DA]" />
            The V2 Standard
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Why Choose V2 Labs <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">Global</em>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A single, senior engineering hub built to eliminate agency drag and deliver production-grade results.
          </p>
        </div>

        {/* =========================================================================
            DESKTOP VIEW (>= 1024px): Clean Hub & Spoke Circuit (Matching Reference)
            ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center relative py-6">
          
          {/* Left 4 Nodes */}
          <div className="col-span-4 flex flex-col gap-5 z-20">
            {LEFT_NODES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  className="group relative flex items-center justify-end"
                >
                  <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,85,218,0.08)] hover:border-[#0055DA]/50 transition-all duration-200 text-right">
                    <div className="flex items-center justify-end gap-3 mb-1">
                      <p className="font-bold text-slate-900 text-sm group-hover:text-[#0055DA] transition-colors">
                        {item.title}
                      </p>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0055DA] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-[#0055DA] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  {/* Connector Terminal Dot */}
                  <div className="w-3 h-3 rounded-full bg-[#0055DA] border-2 border-white shadow-sm shrink-0 -mr-1.5 z-10 hidden xl:block" />
                </motion.div>
              );
            })}
          </div>

          {/* Center Hub Circle */}
          <div className="col-span-4 flex flex-col items-center justify-center relative z-20 px-4">
            
            {/* SVG Circuit Connector Lines between center and nodes */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-visible"
              viewBox="0 0 380 440"
              fill="none"
            >
              {/* Left connector lines */}
              <path d="M 190 220 L 80 55" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 40 160" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 40 270" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 80 375" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Right connector lines */}
              <path d="M 190 220 L 300 55" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 340 160" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 340 270" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <path d="M 190 220 L 300 375" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>

            {/* Central Circle */}
            <div className="w-[240px] h-[240px] rounded-full bg-white border-4 border-slate-900 shadow-[0_12px_40px_rgba(0,0,0,0.08)] flex flex-col items-center justify-center text-center p-6 relative group hover:border-[#0055DA] transition-colors duration-300">
              {/* Outer decorative ring */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-slate-300 pointer-events-none" />

              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0055DA] mb-1">
                V2 Web Labs
              </span>

              <div className="text-2xl font-black text-slate-900 tracking-tight leading-tight mb-2">
                Why <br />
                Choose Us?
              </div>

              <Link
                href="/contact"
                aria-label="Talk to V2 Labs Global about your web or software project"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0055DA] hover:bg-[#0042AF] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm transition-all duration-200 hover:scale-105"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Right 4 Nodes */}
          <div className="col-span-4 flex flex-col gap-5 z-20">
            {RIGHT_NODES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  className="group relative flex items-center justify-start"
                >
                  {/* Connector Terminal Dot */}
                  <div className="w-3 h-3 rounded-full bg-[#0055DA] border-2 border-white shadow-sm shrink-0 -ml-1.5 z-10 hidden xl:block" />

                  <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,85,218,0.08)] hover:border-[#0055DA]/50 transition-all duration-200 text-left">
                    <div className="flex items-center justify-start gap-3 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0055DA] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-[#0055DA] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="font-bold text-slate-900 text-sm group-hover:text-[#0055DA] transition-colors">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* =========================================================================
            MOBILE & TABLET VIEW (< 1024px): Clean Connected Flow
            ========================================================================= */}
        <div className="block lg:hidden">
          {/* Mobile Center Hub Banner */}
          <div className="bg-white rounded-3xl border-2 border-slate-900 p-6 shadow-sm text-center mb-8">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0055DA]">
              V2 Web Labs
            </span>
            <p className="text-2xl font-black text-slate-900 mt-1 mb-2">
              Why Choose Us?
            </p>
            <p className="text-slate-600 text-xs leading-relaxed mb-4 max-w-sm mx-auto">
              Clean engineering, direct Slack collaboration, and 100% code ownership.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#0055DA] text-white text-xs font-bold uppercase tracking-wider"
            >
              <span>Discuss Your Software Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 8 Connected Cards with Vertical Circuit Stem */}
          <div className="relative flex flex-col gap-3.5 pl-6">
            {/* Vertical stem line */}
            <div className="absolute left-[13px] top-4 bottom-4 w-0.5 bg-slate-300" />

            {[...LEFT_NODES, ...RIGHT_NODES].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="relative flex items-center gap-3">
                  {/* Stem node dot */}
                  <div className="absolute -left-6 w-3 h-3 rounded-full bg-[#0055DA] border-2 border-white shadow-xs" />

                  <div className="w-full bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="w-7 h-7 rounded-md bg-blue-50 text-[#0055DA] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <p className="font-bold text-slate-900 text-xs sm:text-sm">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
