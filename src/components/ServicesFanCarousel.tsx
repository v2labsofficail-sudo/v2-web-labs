"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import SpriteIcon from "@/components/SpriteIcon";

interface ServiceItem {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  alt: string;
  tag: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  containerBg?: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Website Development",
    subtitle: "Sub-second Next.js, React & SEO builds",
    href: "/services/web-development/custom-website",
    image: "/images/services/card-website.jpg",
    alt: "Modern custom website UI design showcase in a browser window for V2 Labs Global website development",
    tag: "Web",
  },
  {
    title: "AI Automation & Agents",
    subtitle: "Autonomous LLM & WhatsApp workflows",
    href: "/services/ai-automation",
    image: "/images/services/card-ai.jpg",
    alt: "AI workflow automation and autonomous business agent architecture diagram",
    tag: "AI",
    containerBg: "bg-[#192023]",
  },
  {
    title: "Custom ERP & CRM",
    subtitle: "Inventory, billing & sales pipelines",
    href: "/services/erp-crm",
    image: "/images/services/card-crm.jpg",
    alt: "Custom enterprise ERP and CRM sales pipeline software dashboard",
    tag: "ERP/CRM",
    imageFit: "contain",
    containerBg: "bg-[#E9F7EC]",
  },
  {
    title: "Shopify & E-Commerce",
    subtitle: "High-converting stores & checkout",
    href: "/services/web-development/shopify",
    image: "/images/services/card-ecommerce.jpg",
    alt: "Shopify and custom e-commerce online storefront checkout experience",
    tag: "Commerce",
    containerBg: "bg-[#0057D9]",
  },
  {
    title: "SEO & Digital Growth",
    subtitle: "Organic rankings, AEO & traffic velocity",
    href: "/services/seo-services",
    image: "/images/services/card-seo.jpg",
    alt: "Technical SEO search ranking growth and organic analytics performance",
    tag: "SEO",
    imagePosition: "object-bottom",
    containerBg: "bg-[#0D6296]",
  },
  {
    title: "WordPress Engineering",
    subtitle: "Custom themes, migrations & speed",
    href: "/services/web-development/wordpress",
    image: "/images/services/card-wordpress.jpg",
    alt: "Custom WordPress theme engineering and WooCommerce website speed optimization",
    tag: "WordPress",
    imageFit: "contain",
    containerBg: "bg-[#5BB389]",
  },
  {
    title: "Social Media & Ads",
    subtitle: "Performance ads & multi-channel reach",
    href: "/services/digital-marketing",
    image: "/images/services/card-social.jpg",
    alt: "Social media marketing and Meta Google paid advertising campaign management",
    tag: "Marketing",
    containerBg: "bg-white",
  },
  {
    title: "Custom Software & APIs",
    subtitle: "Tailored portals, contracts & billing",
    href: "/services/custom-software-development",
    image: "/images/services/card-software.jpg",
    alt: "Custom business software portals and backend API integration architecture",
    tag: "Software",
    containerBg: "bg-[#DCE8F8]",
  },
  {
    title: "SaaS & MVP Engineering",
    subtitle: "Multi-tenant apps & cloud dashboards",
    href: "/services/saas-product",
    image: "/images/services/card-saas.jpg",
    alt: "Flat blue vector SaaS architecture diagram connecting Networks, App Server, Mobiles, PCs, Database, and Codes to a central SaaS cloud",
    tag: "SaaS",
    imageFit: "contain",
    containerBg: "bg-white",
  },
  {
    title: "UI/UX & Brand Design",
    subtitle: "Atomic design tokens & product UI",
    href: "/services/ui-ux-brand",
    image: "/images/services/card-ui-ux.jpg",
    alt: "Designer hand on ergonomic mouse with floating Figma, After Effects, Illustrator, InDesign, and Lightroom icons for UI/UX and brand design",
    tag: "Design",
  },
  {
    title: "Video & Motion Design",
    subtitle: "Kinetic reels, brand films & ads",
    href: "/services/video-motion",
    image: "/images/services/card-video-motion.jpg",
    alt: "Kinetic typography social reel and motion graphics brand video editing frame by V2 Labs Global",
    tag: "Motion",
  },
];

function getRelativeOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function ServicesFanCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const dragOffsetRef = useRef(0);
  const didDragRef = useRef(false);
  const wheelCooldownRef = useRef(0);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SERVICES.length);
  }, []);

  const finishDrag = useCallback(() => {
    if (dragStartXRef.current === null) return;
    const dx = dragOffsetRef.current;
    dragStartXRef.current = null;
    dragOffsetRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);

    const threshold = 45;
    if (dx <= -threshold) {
      handleNext();
    } else if (dx >= threshold) {
      handlePrev();
    }

    if (didDragRef.current) {
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
  }, [handleNext, handlePrev]);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (dragStartXRef.current === null) return;
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 8) {
        didDragRef.current = true;
      }
      const clamped = Math.max(-220, Math.min(220, dx));
      dragOffsetRef.current = clamped;
      setDragOffset(clamped);
    };

    const handlePointerUp = () => {
      finishDrag();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [isDragging, finishDrag]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStartXRef.current = e.clientX;
    dragOffsetRef.current = 0;
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelCooldownRef.current < 320) return;
    wheelCooldownRef.current = now;
    if (e.deltaX > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      id="our-services"
      className="pt-16 pb-20 sm:pt-22 sm:pb-28 bg-[#FEFEF3] border-t border-slate-200/70 relative overflow-hidden select-none"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Centered Header + Clean Arrow Controls */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-slate-950 tracking-[-0.025em] leading-[1.08] mb-5">
            <span className="block">Our Services &amp; Solutions</span>
            <span className="block mt-1">
              Built to Scale Your{" "}
              <em className="font-serif italic font-normal tracking-normal pr-1 text-[#0055DA]">
                Business
              </em>
            </span>
          </h2>

          {/* Clean Pill Arrow Controls */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-slate-200 shadow-xs">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="w-9 h-8 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <SpriteIcon id="arrow-left" className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="w-9 h-8 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <SpriteIcon id="arrow-right" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Curved Fanned Card Carousel (Swipe / Drag enabled for touch & desktop) */}
        <div
          onPointerDown={handleStagePointerDown}
          onWheel={handleStageWheel}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            if (didDragRef.current) {
              e.preventDefault();
              e.stopPropagation();
              didDragRef.current = false;
            }
          }}
          className={`relative w-full h-[390px] sm:h-[445px] flex items-center justify-center overflow-visible touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {SERVICES.map((service, idx) => {
            const offset = getRelativeOffset(idx, activeIndex, SERVICES.length);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;

            if (!isVisible) return null;

            const translateX =
              offset === 0
                ? "0%"
                : offset === -1
                  ? "-82%"
                  : offset === 1
                    ? "82%"
                    : offset === -2
                      ? "-154%"
                      : "154%";

            const translateY =
              offset === 0 ? 0 : absOffset === 1 ? 26 : 74;

            const rotate =
              offset === 0
                ? 0
                : offset === -1
                  ? -8
                  : offset === 1
                    ? 8
                    : offset === -2
                      ? -16
                      : 16;

            const scale =
              offset === 0 ? 1 : absOffset === 1 ? 0.92 : 0.84;

            const zIndex = offset === 0 ? 30 : absOffset === 1 ? 20 : 10;

            const cardClassName = `group absolute w-[256px] sm:w-[296px] lg:w-[316px] h-[350px] sm:h-[395px] rounded-[30px] p-3 flex flex-col gap-2.5 border bg-white ${
              isDragging
                ? "transition-none"
                : "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            } ${
              offset === 0
                ? "border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
                : "border-slate-200/80 shadow-[0_14px_34px_rgba(15,23,42,0.08)] hover:border-slate-300"
            }`;

            const cardTransform = `translateX(calc(${translateX} + ${Math.round(
              dragOffset * 0.45
            )}px)) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;

            const cardInner = (
              <>
                {/* Top Clean White Pill Header */}
                <div className="shrink-0 rounded-full bg-white border border-slate-200/90 pl-4 pr-1.5 py-1.5 flex items-center justify-between gap-2 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                  <div className="min-w-0 text-left">
                    <p className="text-xs sm:text-[0.82rem] font-bold text-slate-950 leading-tight truncate">
                      {service.title}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight truncate mt-0.5">
                      {service.subtitle}
                    </p>
                  </div>

                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-100 group-hover:bg-slate-900 text-slate-900 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <SpriteIcon id="arrow-right" className="w-4 h-4" />
                  </span>
                </div>

                {/* Centered Visual Frame */}
                <div
                  className={`relative flex-1 w-full rounded-[22px] overflow-hidden flex items-center justify-center ${
                    service.containerBg ?? "bg-slate-50"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    loading="lazy"
                    draggable={false}
                    sizes="(max-width: 640px) 256px, 316px"
                    className={`${
                      service.imageFit === "contain" ? "object-contain" : "object-cover"
                    } ${service.imagePosition ?? "object-center"} select-none pointer-events-none`}
                  />
                </div>
              </>
            );

            if (offset === 0) {
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  draggable={false}
                  aria-label={`View ${service.title} details`}
                  style={{
                    transform: cardTransform,
                    zIndex,
                  }}
                  className={cardClassName}
                >
                  {cardInner}
                </Link>
              );
            }

            return (
              <div
                key={service.href}
                role="button"
                tabIndex={0}
                aria-label={`Center ${service.title}`}
                style={{
                  transform: cardTransform,
                  zIndex,
                }}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={cardClassName}
              >
                {cardInner}
              </div>
            );
          })}
        </div>

        {/* Direct Descriptive Links to Core Service Pages */}
        <nav
          aria-label="Core Services"
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {[
            { label: "Explore Website Development", href: "/services/website-development" },
            { label: "View E-Commerce Development", href: "/services/ecommerce-development" },
            { label: "Discover AI Automation Services", href: "/services/ai-automation" },
            { label: "Explore Custom ERP Solutions", href: "/services/erp-development" },
            { label: "See Custom CRM Services", href: "/services/crm-development" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-4 py-2 text-xs sm:text-[0.8rem] font-semibold text-slate-700 hover:border-[#0055DA] hover:text-[#0055DA] shadow-xs transition-colors"
            >
              <span>{item.label}</span>
              <SpriteIcon id="arrow-right" className="w-3.5 h-3.5" />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
