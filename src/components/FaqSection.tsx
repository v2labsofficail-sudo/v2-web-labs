"use client";

import React from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  items: FaqItem[];
};

export default function FaqSection({ items }: FaqSectionProps) {
  return (
    <section className="mb-24 relative z-10 max-w-[1100px] mx-auto">
      <div className="text-center md:text-left mb-12">
        <div className="inline-block bg-[#111111]/[0.08] text-[#111111] px-4 py-1.5 rounded-full text-[0.7rem] font-black uppercase tracking-widest mb-3">
          FAQ
        </div>
        <h2 className="text-2xl sm:text-[2rem] font-black text-[#0F172A] tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-[#111111] text-sm mt-2 max-w-[650px]">
          Answering common inquiries about our custom engineering capabilities, pricing models, and development processes.
        </p>
      </div>

      <div className="space-y-3.5 max-w-[850px]">
        {items.map((item, idx) => (
          <details
            key={idx}
            open={idx === 0}
            className="group border border-slate-200/90 hover:border-slate-300 open:border-[#0055DA] rounded-2xl bg-white transition-colors duration-200 overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.02)] open:shadow-[0_10px_28px_rgba(0,85,218,0.07)]"
          >
            <summary className="list-none [&::-webkit-details-marker]:hidden w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer">
              <span className="font-bold text-sm sm:text-base text-slate-950 group-open:text-[#0055DA] transition-colors">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-slate-100 text-slate-700 group-open:bg-[#0055DA] group-open:text-white font-bold text-sm transition-colors"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </span>
            </summary>
            <div className="border-t border-slate-100 px-6 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
