"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import SpriteIcon from "@/components/SpriteIcon";
import { serviceItems } from "@/lib/site-data";
import StartProjectModal from "@/components/StartProjectModal";

const serviceMenuContent = {
  "digital-marketing": {
    name: "Digital Marketing",
    desc: "SEO & Ads Management",
  },
  "web-platform": {
    name: "Web Development",
    desc: "Custom Web, WordPress & Shopify",
  },
  "ui-ux-brand": {
    name: "Social Media",
    desc: "Growth & Management",
  },
  "video-motion": {
    name: "Video Editing",
    desc: "Reels & Ads Production",
  },
  "erp-crm": {
    name: "ERP & CRM",
    desc: "Business Tools & Dashboards",
  },
  "saas-product": {
    name: "SaaS Product",
    desc: "MVP & Platform Delivery",
  },
  "ai-automation": {
    name: "AI Automation",
    desc: "Agents & Workflow Systems",
  },
} as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleOpenModal = () => setIsProjectModalOpen(true);
    window.addEventListener("open-start-project-modal", handleOpenModal);
    return () => window.removeEventListener("open-start-project-modal", handleOpenModal);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMenuOpen(false);
      setIsServicesOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const services = serviceItems.map((service) => {
    const menuContent = serviceMenuContent[service.slug as keyof typeof serviceMenuContent];

    return {
      ...service,
      name: menuContent?.name ?? service.navLabel,
      desc: menuContent?.desc ?? service.summary,
    };
  });

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`w-full z-[900] select-none ${
          isHome
            ? "absolute top-0 left-0 py-3.5 px-4 sm:px-8 lg:px-12 bg-transparent border-b border-transparent"
            : "relative py-3 px-4 sm:px-8 lg:px-12 bg-[#FEFEF3] border-b border-slate-200/50"
        }`}
      >
        <div className="flex justify-between items-center w-full max-w-[1280px] mx-auto">
          {/* Left: Clean Brand Lockup */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              aria-label="V2 Labs Global Homepage"
              className="flex items-center group active:scale-[0.98] transition-transform"
            >
              <Logo showTagline={false} dark={false} className="h-8 sm:h-9" />
            </Link>
            <span className="hidden sm:inline-block text-slate-300 text-sm font-light select-none">&times;</span>
            <span className="hidden sm:inline-block text-slate-600 text-[0.84rem] font-medium tracking-tight truncate">
              Web &amp; AI Agency
            </span>
          </div>

          {/* Right: Direct CTA Button + 3-Bar Navigation Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsProjectModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 bg-[#5B8DEF] hover:bg-[#0055DA] text-white font-semibold text-xs sm:text-[0.84rem] px-5 py-2.5 rounded-xl shadow-[0_4px_14px_rgba(91,141,239,0.28)] hover:shadow-[0_6px_20px_rgba(0,85,218,0.32)] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 3L6.5 13L9.5 6.5L2 3Z" fill="#0F172A" />
                <path d="M8.5 3L14 3L10.5 10L8.5 3Z" fill="white" />
              </svg>
              <span>Book a call</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setHasOpenedDrawer(true);
                setIsMenuOpen((prev) => !prev);
              }}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="w-10 h-10 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 rounded-xl shadow-xs flex items-center justify-center text-slate-900 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <SpriteIcon id={isMenuOpen ? "close" : "menu"} className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Scrolled Floating Hamburger Button Only (Right Side) */}
      <button
        type="button"
        onClick={() => {
          setHasOpenedDrawer(true);
          setIsMenuOpen((prev) => !prev);
        }}
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        className={`fixed top-4 right-4 sm:top-5 sm:right-8 z-[1000] w-11 h-11 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 rounded-xl shadow-[0_8px_24px_rgba(15,23,42,0.1)] flex items-center justify-center text-slate-900 active:scale-95 transition-all duration-200 cursor-pointer ${
          isScrolled && !isMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <SpriteIcon id="menu" className="w-4 h-4" />
      </button>

      {hasOpenedDrawer && (
        <aside
          aria-label="Site Navigation"
          className={`fixed inset-0 z-[1100] bg-[#FEFEF3] flex flex-col overflow-y-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          style={{ visibility: isMenuOpen ? "visible" : "hidden" }}
        >
          {/* Top Bar inside Full-Screen Menu */}
          <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between shrink-0">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center"
            >
              <Logo showTagline={false} dark={false} className="h-8 sm:h-9" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="w-10 h-10 rounded-full hover:bg-slate-200/60 text-slate-900 flex items-center justify-center active:scale-95 transition-all cursor-pointer"
              aria-label="Close navigation menu"
            >
              <SpriteIcon id="close" className="w-5 h-5" />
            </button>
          </div>

          {/* Centered Minimal Navigation Stack */}
          <nav
            aria-label="Full Screen Menu"
            className="flex-1 flex flex-col items-center justify-center px-5 py-6 text-center max-w-[680px] w-full mx-auto"
          >
            <div className="flex flex-col items-center gap-2.5 sm:gap-3 w-full">
              {/* Home */}
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname === "/"
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                Home
              </Link>

              {/* About Us */}
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname === "/about"
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                About Us
              </Link>

              {/* Services Dropdown Toggle + Expandable Menu (Mobile & Desktop) */}
              <div className="w-full flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((prev) => !prev)}
                  aria-expanded={isServicesOpen}
                  className={`inline-flex items-center gap-2 text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors cursor-pointer ${
                    pathname.startsWith("/services") || isServicesOpen
                      ? "text-[#0055DA]"
                      : "text-slate-950 hover:text-[#0055DA]"
                  }`}
                >
                  <span>Services</span>
                  <SpriteIcon
                    id="chevron-down"
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isServicesOpen && (
                  <div className="mt-3 mb-2 w-full max-w-[580px] rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-[0_14px_40px_rgba(15,23,42,0.06)] text-left animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0055DA]">
                        Our Services
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-xs font-bold text-slate-900 hover:text-[#0055DA] transition-colors"
                      >
                        All Services &rarr;
                      </Link>
                    </div>

                    {/* Featured Web Development Cluster */}
                    <div className="mb-3 pb-3 border-b border-slate-100">
                      <Link
                        href="/services/web-development"
                        onClick={() => setIsMenuOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-950 hover:text-[#0055DA] transition-colors mb-2"
                      >
                        <span>Web Development</span>
                        <span>&rarr;</span>
                      </Link>
                      <div className="flex flex-wrap gap-1.5">
                        {services
                          .find((s) => s.slug === "web-platform")
                          ?.subServices?.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setIsMenuOpen(false)}
                              className="px-3 py-1.5 rounded-lg bg-[#0055DA]/[0.06] hover:bg-[#0055DA] text-[#0055DA] hover:text-white text-[11px] font-bold transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                      </div>
                    </div>

                    {/* Other Core Services */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {services
                        .filter((s) => s.slug !== "web-platform")
                        .map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="min-w-0">
                              <span className="block text-xs font-bold text-slate-900 group-hover:text-[#0055DA] truncate">
                                {s.name}
                              </span>
                              <span className="block text-[10px] text-slate-500 truncate">
                                {s.desc}
                              </span>
                            </div>
                            <span className="text-xs text-slate-300 group-hover:text-[#0055DA] ml-2">
                              &rarr;
                            </span>
                          </Link>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Work */}
              <Link
                href="/work"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname.startsWith("/work")
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                Work
              </Link>

              {/* Plans */}
              <Link
                href="/plans/web-development"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname.startsWith("/plans")
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                Plans
              </Link>

              {/* Blogs */}
              <Link
                href="/blog"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname.startsWith("/blog")
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                Blogs
              </Link>

              {/* Contact Us */}
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className={`text-[1.45rem] sm:text-[1.85rem] lg:text-[2rem] font-bold tracking-tight leading-snug transition-colors ${
                  pathname === "/contact"
                    ? "text-[#0055DA]"
                    : "text-slate-950 hover:text-[#0055DA]"
                }`}
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </aside>
      )}

      <StartProjectModal isOpen={isProjectModalOpen} onClose={() => setIsProjectModalOpen(false)} />
    </>
  );
}
