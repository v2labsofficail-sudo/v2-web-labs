"use client";

import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import SpriteIcon from "@/components/SpriteIcon";
import { trackEvent } from "@/lib/analytics";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white border-t border-neutral-900">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-neutral-900">
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" aria-label="V2 Labs Global Footer Home" className="mb-4 inline-block">
              <Logo dark={true} alt="V2 Labs Global" className="h-9 sm:h-10" />
            </Link>
            <p className="text-white text-sm leading-relaxed mb-6 max-w-sm">
              V2 Labs Global is a technology and digital growth company based in Mira Bhayandar. We engineer high-performance web platforms, custom ERP &amp; CRM systems, AI automations, and conversion-focused growth marketing.
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: "https://www.linkedin.com/company/v2labsco/", label: "LinkedIn", icon: "linkedin" },
                { href: "https://x.com/v2labsglobal", label: "X (Twitter)", icon: "x" },
                { href: "https://www.instagram.com/v2.labsglobal?igsh=bmd5ZzJrcHl4NGls", label: "Instagram", icon: "instagram" },
                { href: "https://wa.me/917021827910", label: "WhatsApp", icon: "whatsapp" },
                { href: "https://github.com/v2labsglobal", label: "GitHub", icon: "github" },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  onClick={s.icon === "whatsapp" ? () => trackEvent("whatsapp_click", { location: "footer" }) : undefined}
                  className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
                >
                  <SpriteIcon id={s.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">Solutions</p>
            <ul className="v2-footer-list space-y-2.5 text-sm">
              <li><Link href="/services/web-development">Web Development</Link></li>
              <li><Link href="/services/web-development/wordpress">WordPress Development</Link></li>
              <li><Link href="/services/web-development/shopify">Shopify &amp; E-commerce</Link></li>
              <li><Link href="/services/ai-automation">AI Automations &amp; Agents</Link></li>
              <li><Link href="/services/erp-development">Custom ERP &amp; CRM</Link></li>
              <li><Link href="/services/seo-services">SEO &amp; Organic Growth</Link></li>
              <li><Link href="/digital-marketing-agency-mira-bhayandar">Mira Road &amp; Bhayandar SEO</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">Company</p>
            <ul className="v2-footer-list space-y-2.5 text-sm">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/work">Case Studies</Link></li>
              <li><Link href="/plans/web-development">Plans &amp; Packages</Link></li>
              <li><Link href="/careers">Careers at V2 Labs</Link></li>
              <li><Link href="/blog">Insights &amp; Blog</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">Contact</p>
            <div className="space-y-3 text-sm">
              <p>
                <span className="block text-[11px] font-bold text-neutral-300 uppercase">Email</span>
                <a href="mailto:contact@v2labsglobal.com" className="text-white hover:text-[#38BDF8] font-semibold">contact@v2labsglobal.com</a>
              </p>
              <p>
                <span className="block text-[11px] font-bold text-neutral-300 uppercase">Phone</span>
                <a
                  href="tel:+917021827910"
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="text-white hover:text-[#38BDF8] font-semibold"
                >
                  +91 70218 27910
                </a>
              </p>
              <p>
                <span className="block text-[11px] font-bold text-neutral-300 uppercase">Primary Office</span>
                <span className="text-white font-medium">Mira Bhayandar, Maharashtra 401105, India</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
          <p className="font-medium">&copy; {currentYear} V2 Labs Global. All rights reserved.</p>
          <div className="v2-footer-list flex items-center gap-6">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
