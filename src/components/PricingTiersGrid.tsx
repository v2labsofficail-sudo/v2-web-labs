"use client";

import React from "react";
import Link from "next/link";
import { saveSelectedPlan } from "@/lib/plan-presets";
import { trackEvent } from "@/lib/analytics";
import SpriteIcon from "@/components/SpriteIcon";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { PricingCategory } from "@/lib/site-data";

interface PricingTiersGridProps {
  category: PricingCategory;
  activePlanIdx?: number;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  onSelectDot?: (idx: number) => void;
  cardIdPrefix?: string;
}

export default function PricingTiersGrid({
  category,
  activePlanIdx = 1,
  onScroll,
  onSelectDot,
  cardIdPrefix = "service-card",
}: PricingTiersGridProps) {
  const getLeftIconId = () => {
    if (category.id === "branding") return "layers";
    if (category.id === "ecommerce") return "card";
    if (category.id === "erp-crm") return "database";
    return "monitor";
  };

  const leftIconId = getLeftIconId();

  return (
    <div className="relative">
      <div
        onScroll={onScroll}
        className="flex lg:grid gap-6 lg:grid-cols-3 items-stretch max-w-[1160px] mx-auto overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory scroll-smooth no-scrollbar pb-6 lg:pb-0 px-2 lg:px-0"
      >
        {category.plans.map((plan, idx) => {
          const isPopular = Boolean(plan.popular);
          const isCustom = plan.price.toLowerCase().includes("custom");

          return (
            <div
              key={plan.name}
              id={`${cardIdPrefix}-${category.id}-${idx}`}
              className={`snap-center snap-always shrink-0 w-[86vw] sm:w-[370px] lg:w-auto relative rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 bg-white ${
                isPopular
                  ? "border-2 border-[#0055DA] shadow-[0_18px_48px_rgba(0,85,218,0.1)] z-10"
                  : "border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.03)] hover:border-slate-300 hover:shadow-[0_14px_34px_rgba(15,23,42,0.06)]"
              }`}
            >
              <div>
                {/* Top Icon Box */}
                <div className="mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                      isPopular
                        ? "bg-[#0055DA]/10 border-[#0055DA]/20 text-[#0055DA]"
                        : "bg-slate-50 border-slate-200 text-slate-900"
                    }`}
                  >
                    {idx === 0 ? (
                      <SpriteIcon id={leftIconId} className="w-5 h-5" />
                    ) : isPopular ? (
                      <SpriteIcon id="bolt" className="w-5 h-5" />
                    ) : (
                      <SpriteIcon id="layers" className="w-5 h-5" />
                    )}
                  </div>
                </div>

                {/* Title + Recommended Badge */}
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950">
                    {plan.name}
                  </h3>
                  {isPopular && (
                    <span className="px-2.5 py-0.5 rounded-md bg-[#0055DA] text-white text-[10px] font-bold tracking-wide">
                      Recommended
                    </span>
                  )}
                </div>

                {/* Description + Best For */}
                <p className="text-xs font-medium text-slate-600 leading-relaxed">
                  {plan.description}
                </p>
                {plan.bestFor && (
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5 min-h-[34px]">
                    <span className="font-semibold text-slate-700">Best for:</span>{" "}
                    {plan.bestFor}
                  </p>
                )}

                {/* One-Time Price */}
                <div className="flex items-baseline mt-5 mb-5">
                  {!isCustom && (
                    <span className="text-xs font-medium text-slate-500 mr-1.5">
                      from
                    </span>
                  )}
                  <span className="text-[1.95rem] sm:text-[2.2rem] font-black tracking-tight text-slate-950 leading-none">
                    {plan.price}
                  </span>
                  {!isCustom && (
                    <span className="text-xs font-bold text-slate-500 ml-1.5">
                      one-time
                    </span>
                  )}
                </div>

                {/* Full-Width CTA Button (state-based prefill, clean /contact URL) */}
                <Link
                  href="/contact"
                  onClick={() => {
                    saveSelectedPlan(plan.slug);
                    trackEvent("cta_click", {
                      location: "pricing_card",
                      plan: plan.slug,
                      label: plan.ctaText,
                    });
                  }}
                  className={`group/btn w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold text-xs sm:text-[0.82rem] transition-all duration-200 ${
                    isPopular
                      ? "bg-slate-950 hover:bg-[#0055DA] text-white shadow-xs"
                      : "bg-slate-100 hover:bg-[#0055DA] text-slate-900 hover:text-white border border-slate-200/70 hover:border-[#0055DA]"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                      isPopular
                        ? "bg-white/15 text-white"
                        : "bg-slate-950 text-white group-hover/btn:bg-white group-hover/btn:text-[#0055DA]"
                    }`}
                  >
                    <SpriteIcon id="arrow-right" className="w-3.5 h-3.5" />
                  </span>
                </Link>

                {/* One-Time Project Pricing Breakdown Box */}
                {plan.scopeRows && plan.scopeRows.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11px] font-bold text-slate-900 mb-2">
                      One-time project pricing
                    </p>
                    <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-1.5 divide-y divide-slate-200/70">
                      {plan.scopeRows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-3 py-2 text-xs"
                        >
                          <span className="text-slate-600 font-medium truncate">
                            {row.label}
                          </span>
                          <span className="text-slate-950 font-bold tabular-nums shrink-0">
                            {row.cost}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Included Checklist */}
                <div className="mt-6">
                  <p className="text-xs font-bold text-slate-900 mb-3">
                    {plan.includedHeading ?? "What's Included"}
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-black ${
                            isPopular
                              ? "bg-[#0055DA] text-white"
                              : "bg-slate-200/80 text-slate-600"
                          }`}
                        >
                          &#10003;
                        </span>
                        <span className="text-slate-600 text-xs font-medium leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Deliverable Tags */}
              {plan.badges && plan.badges.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-100">
                  {plan.badges.map((b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200/70 text-[10px] font-bold uppercase tracking-wider text-slate-700"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Dots Indicator */}
      {onSelectDot && (
        <div className="flex justify-center gap-2 mt-3 lg:hidden">
          {category.plans.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectDot(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activePlanIdx === idx ? "bg-[#0055DA] w-6" : "bg-slate-300 w-2"
              }`}
              aria-label={`Go to plan ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Bottom One-Time Clarification + Prominent Talk to Us CTA */}
      <div className="mt-10 sm:mt-12 text-center max-w-2xl mx-auto px-4">
        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
          All packages are <strong className="text-slate-900">one-time project costs</strong> with 100% source code ownership. Domain &amp; hosting renewals are billed separately by your provider.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-bold text-slate-800">
          <span>Need a custom scope or more information?</span>
          <Link
            href="/contact"
            onClick={() => trackEvent("cta_click", { location: "pricing_footer", label: "Talk to us" })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-[#0055DA] text-white text-xs font-bold transition-colors"
          >
            <span>Talk to us</span>
            <SpriteIcon id="arrow-right" className="w-3.5 h-3.5" />
          </Link>
          <WhatsAppButton
            label="WhatsApp Pricing Desk"
            message={`Hi V2 Labs Global, I have a question about ${category.name} plans.`}
            location={`pricing_${category.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
          />
          <a
            href="tel:+917021827910"
            onClick={() => trackEvent("phone_click", { location: "pricing_footer" })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0055DA] text-slate-900 hover:text-[#0055DA] text-xs font-bold transition-colors"
          >
            <SpriteIcon id="phone" className="w-3.5 h-3.5" />
            <span>+91 70218 27910</span>
          </a>
        </div>
      </div>
    </div>
  );
}
