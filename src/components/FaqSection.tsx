"use client";

import React from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  items: FaqItem[];
};

type FaqAccordionListProps = {
  items: FaqItem[];
  className?: string;
};

/**
 * Renders a direct, card-free FAQ list with an accessible open/close + / - toggle.
 */
export function FaqAccordionList({ items, className = "" }: FaqAccordionListProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className={`w-full divide-y divide-slate-200/80 border-y border-slate-200/80 ${className}`.trim()}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
            >
              <h3
                className={`font-bold text-base sm:text-lg leading-snug transition-colors duration-200 ${
                  isOpen ? "text-[#0055DA]" : "text-slate-950 group-hover:text-[#0055DA]"
                }`}
              >
                {item.question}
              </h3>
              <span
                aria-hidden="true"
                className={`relative flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-200 ${
                  isOpen ? "text-[#0055DA]" : "text-slate-700 group-hover:text-[#0055DA]"
                }`}
              >
                <span className="h-[2px] w-3.5 rounded-full bg-current" />
                <span
                  className={`absolute h-3.5 w-[2px] rounded-full bg-current transition-all duration-200 ${
                    isOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-sm sm:text-[0.95rem] text-slate-600 leading-relaxed font-medium">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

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

      <FaqAccordionList items={items} className="max-w-[850px]" />
    </section>
  );
}
