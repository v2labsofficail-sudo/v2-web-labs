"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  items: FaqItem[];
};

export default function FaqSection({ items }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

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
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`border rounded-2xl bg-white transition-colors duration-200 overflow-hidden ${
                isOpen
                  ? "border-[#0055DA] shadow-[0_10px_28px_rgba(0,85,218,0.07)]"
                  : "border-slate-200/90 hover:border-slate-300 shadow-[0_2px_8px_rgba(15,23,42,0.02)]"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                id={`faq-btn-${idx}`}
                aria-expanded={isOpen}
              >
                <span
                  className={`font-bold text-sm sm:text-base transition-colors ${
                    isOpen
                      ? "text-[#0055DA]"
                      : "text-slate-950 group-hover:text-[#0055DA]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#0055DA] text-white"
                      : "bg-slate-100 text-slate-700 group-hover:bg-[#0055DA]/10 group-hover:text-[#0055DA]"
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-[300px] border-t border-slate-100" : "max-h-0"
                }`}
                style={{ overflow: "hidden" }}
              >
                <div className="px-6 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {item.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
