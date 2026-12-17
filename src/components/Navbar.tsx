"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { serviceItems } from "@/lib/site-data";
import StartProjectModal from "@/components/StartProjectModal";

const Icons = {
  About: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0110.089 21m-5.08-1.214a9.3 9.3 0 013.478-3.99 7 7 0 1113.13 0c-.08.68-.08 1.364 0 2.05m-13.13 0c.287.05.576.088.867.113m11.396-.113a11.5 11.5 0 01-11.396 0" />
    </svg>
  ),
  Contact: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  Marketing: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="4" y="5" width="16" height="14" rx="1.5" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M4 9h16" />
      <circle cx="12" cy="14" r="3.5" />
      <path d="M12 10.5a5.4 5.4 0 0 0 0 7" />
      <path d="M8.7 14h6.6" />
    </svg>
  ),
  Website: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
      <rect x="4" y="6" width="11" height="12" rx="1.5" />
      <rect x="9" y="3" width="11" height="12" rx="1.5" />
      <path d="M7 9h5" />
      <path d="M7 12h5" />
      <path d="M7 15h4" />
      <path d="M12 6h5" />
      <path d="M12 9h5" />
    </svg>
  ),
  Social: () => (
    <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill="#1DA1F2" />
      <path d="M34.6 17.2c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.5.9a4 4 0 0 0-6.9 2.7c0 .3 0 .6.1.9-3.3-.2-6.3-1.8-8.3-4.3-.4.6-.5 1.3-.5 2.1 0 1.4.7 2.7 1.9 3.4-.6 0-1.2-.2-1.8-.5 0 2 1.4 3.7 3.3 4.1-.3.1-.7.1-1 .1-.2 0-.5 0-.8-.1.5 1.7 2.1 2.9 4 2.9A8 8 0 0 1 16 30c-.4 0-.8 0-1.2-.1A11.3 11.3 0 0 0 21 31.7c7.4 0 11.4-6.4 11.4-12v-.6c.8-.5 1.5-1.2 2.2-1.9Z" fill="white" />
    </svg>
  ),
  VideoPlay: () => (
    <svg className="h-6 w-6" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="40" height="28" rx="6" fill="#4FC3F7" />
      <path d="M20 15.5c0-1.2 1.3-1.9 2.3-1.3l10.3 6.5c1 .6 1 2 0 2.6l-10.3 6.5c-1 .6-2.3-.1-2.3-1.3V15.5Z" fill="white" />
      <path d="M14 39h20" stroke="#4FC3F7" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  Branding: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M12 3 4 7l8 4 8-4-8-4Z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 17l8 4 8-4" />
    </svg>
  ),
  Erp: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 10h16" />
      <path d="M10 4v16" />
    </svg>
  ),
  Saas: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 9h10" />
      <path d="M7 13h7" />
      <path d="M7 17h4" />
    </svg>
  ),
  Automation: () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9A1.65 1.65 0 0 0 20.91 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  ),
};

const serviceMenuContent = {
  "digital-marketing": {
    name: "Digital Marketing",
    desc: "SEO & Ads Management",
    icon: <Icons.Marketing />,
    iconWrap: "text-slate-950",
  },
  "web-platform": {
    name: "Web Development",
    desc: "Custom Web, WordPress & Shopify",
    icon: <Icons.Website />,
    iconWrap: "text-slate-950",
  },
  "ui-ux-brand": {
    name: "Social Media",
    desc: "Growth & Management",
    icon: <Icons.Social />,
    iconWrap: "",
  },
  "video-motion": {
    name: "Video Editing",
    desc: "Reels & Ads Production",
    icon: <Icons.VideoPlay />,
    iconWrap: "",
  },
  "erp-crm": {
    name: "ERP & CRM",
    desc: "Business Tools & Dashboards",
    icon: <Icons.Erp />,
    iconWrap: "text-slate-950",
  },
  "saas-product": {
    name: "SaaS Product",
    desc: "MVP & Platform Delivery",
    icon: <Icons.Saas />,
    iconWrap: "text-slate-950",
  },
  "ai-automation": {
    name: "AI Automation",
    desc: "Agents & Workflow Systems",
    icon: <Icons.Automation />,
    iconWrap: "text-slate-950",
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
      icon: menuContent?.icon ?? <Icons.Branding />,
      iconWrap: menuContent?.iconWrap ?? "text-slate-950",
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
              {isMenuOpen ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                  <line x1="10" y1="17" x2="14" y2="17" />
                </svg>
              )}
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
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="10" y1="17" x2="14" y2="17" />
        </svg>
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
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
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
                  <svg
                    className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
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
                href="/plans"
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
