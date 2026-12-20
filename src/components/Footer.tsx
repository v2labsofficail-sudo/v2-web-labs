import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import SpriteIcon from "@/components/SpriteIcon";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-black text-white border-t border-neutral-900 select-none">
      {/* Main Footer Content */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-neutral-900">
          
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" aria-label="V2 Labs Global Footer Home" className="mb-4 inline-block">
              <Logo
                dark={true}
                alt="V2 Labs Global — Web, AI & Enterprise Software Partner"
                className="h-9 sm:h-10"
              />
            </Link>
            <p className="text-white !text-white text-sm leading-relaxed mb-6 max-w-sm" style={{ color: "#FFFFFF" }}>
              V2 Labs Global is a technology and digital growth company based in Mira Bhayandar. We engineer high-performance web platforms, custom ERP &amp; CRM systems, AI automations, and conversion-focused growth marketing.
            </p>

            {/* Social Links with sprite icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/v2labsco/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
              >
                <SpriteIcon id="linkedin" className="w-4 h-4" />
              </a>

              <a
                href="https://x.com/v2labsglobal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
              >
                <SpriteIcon id="x" className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.instagram.com/v2.labsglobal?igsh=bmd5ZzJrcHl4NGls"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
              >
                <SpriteIcon id="instagram" className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/917021827910"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
              >
                <SpriteIcon id="whatsapp" className="w-4 h-4" />
              </a>

              <a
                href="https://github.com/v2labsglobal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-[#0055DA] text-white border border-neutral-800 flex items-center justify-center transition-colors"
              >
                <SpriteIcon id="github" className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Solutions
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/web-development" className="text-neutral-200 hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/web-development/wordpress" className="text-neutral-200 hover:text-white transition-colors">
                  WordPress Development
                </Link>
              </li>
              <li>
                <Link href="/services/web-development/shopify" className="text-neutral-200 hover:text-white transition-colors">
                  Shopify &amp; E-commerce
                </Link>
              </li>
              <li>
                <Link href="/services/ai-automation" className="text-neutral-200 hover:text-white transition-colors">
                  AI Automations &amp; Agents
                </Link>
              </li>
              <li>
                <Link href="/services/erp-development" className="text-neutral-200 hover:text-white transition-colors">
                  Custom ERP Software
                </Link>
              </li>
              <li>
                <Link href="/services/crm-development" className="text-neutral-200 hover:text-white transition-colors">
                  Custom CRM Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="text-neutral-200 hover:text-white transition-colors">
                  SaaS Product Development
                </Link>
              </li>
              <li>
                <Link href="/services/seo-services" className="text-neutral-200 hover:text-white transition-colors">
                  SEO &amp; Organic Growth
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company (2 cols) */}
          <div className="lg:col-span-2 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-neutral-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-neutral-200 hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/plans" className="text-neutral-200 hover:text-white transition-colors">
                  Plans &amp; Packages
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-neutral-200 hover:text-white transition-colors">
                  Careers at V2 Labs
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-neutral-200 hover:text-white transition-colors">
                  Insights &amp; Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact
            </p>
            <div className="space-y-3.5 text-sm">
              <p className="flex flex-col">
                <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-0.5">Email</span>
                <a href="mailto:contact@v2labsglobal.com" className="text-white hover:text-[#38BDF8] transition-colors font-semibold">
                  contact@v2labsglobal.com
                </a>
              </p>
              <p className="flex flex-col">
                <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-0.5">Phone</span>
                <a href="tel:+917021827910" className="text-white hover:text-[#38BDF8] transition-colors font-semibold">
                  +91 7021827910
                </a>
              </p>
              <p className="flex flex-col">
                <span className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-0.5">Primary Office</span>
                <span className="text-white font-medium">
                  Mira Bhayandar, Maharashtra 401105, India
                </span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
          <p className="text-white !text-white font-medium" style={{ color: "#FFFFFF" }}>© {currentYear} V2 Labs Global. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-neutral-200 hover:text-white transition-colors" style={{ color: "#E5E5E5" }}>
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-neutral-200 hover:text-white transition-colors" style={{ color: "#E5E5E5" }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
