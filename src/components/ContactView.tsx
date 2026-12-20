"use client";

import Image from "next/image";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import SpriteIcon from "@/components/SpriteIcon";
import WhatsAppButton from "@/components/WhatsAppButton";
import { trackEvent } from "@/lib/analytics";
import type { PlanPreset } from "@/lib/plan-presets";

export default function ContactView({ initialPlan }: { initialPlan: PlanPreset | null }) {
  return (
    <div className="min-h-screen bg-[#FEFEF3] text-[#111111]">
      <section className="bg-[#FEFEF3] px-6 pt-20 pb-12 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[0.78rem] font-extrabold uppercase tracking-[0.18em] text-[#0055DA]">
            Get In Touch
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Let&apos;s talk about your{" "}
            <em className="font-serif italic font-normal tracking-normal pr-1 text-[#0055DA]">
              project
            </em>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg font-medium">
            Complete the step-by-step project scope below and our engineering team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-[#1E6BFF] to-[#0055DA] text-white pt-12 sm:pt-16 pb-0">
        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between pt-2 lg:pt-4">
              <div className="space-y-4 pb-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-100">
                  Direct Engineering Desk
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  Speak directly with our team
                </h2>

                <div className="flex flex-col gap-3 pt-1">
                  <a
                    href="tel:+917021827910"
                    onClick={() => trackEvent("phone_click", { location: "contact_desk" })}
                    className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-bold text-base sm:text-lg transition-colors w-fit"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                      <SpriteIcon id="phone" className="w-4 h-4" />
                    </span>
                    <span>+91 70218 27910</span>
                  </a>

                  <WhatsAppButton
                    label="Chat on WhatsApp"
                    message="Hi V2 Labs Global, I'd like to discuss a project scope."
                    location="contact_desk"
                    className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-xs w-fit transition-colors"
                  />

                  <a
                    href="mailto:contact@v2labsglobal.com"
                    className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-semibold text-sm sm:text-base transition-colors w-fit"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                      <SpriteIcon id="mail" className="w-4 h-4" />
                    </span>
                    <span>contact@v2labsglobal.com</span>
                  </a>

                  <div className="inline-flex items-center gap-3 text-blue-100 font-medium text-sm">
                    <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                      <SpriteIcon id="map-pin" className="w-4 h-4" />
                    </span>
                    <span>Mira Bhayandar, Thane, India • Mon–Sat 9 AM–6 PM</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex justify-center lg:justify-start items-end">
                <Image
                  src="/images/contact-models-cutout.png"
                  alt="V2 Labs Global Engineering and Strategy Consultants"
                  width={475}
                  height={495}
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 410px"
                  className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] h-auto object-contain object-bottom select-none drop-shadow-[0_18px_36px_rgba(0,25,85,0.28)]"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 pb-6 lg:pb-16 flex items-center">
              <div className="rounded-[2rem] border border-slate-200 bg-white text-[#111111] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,25,85,0.26)] w-full">
                <ProjectInquiryForm variant="page" initialPlan={initialPlan} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="v2-card">
            <h2 className="text-lg font-black text-slate-950 mb-2">Who We Work With</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We partner with startups, SMEs, manufacturers, and D2C brands in Mumbai, across India, and internationally (US, UK, UAE) looking for senior full-stack engineering on fixed one-time pricing.
            </p>
          </div>
          <div className="v2-card">
            <h2 className="text-lg font-black text-slate-950 mb-2">How Pricing &amp; Scoping Works</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Starter packages begin at ₹2,999 for websites, ₹4,999 for e-commerce stores, ₹9,999 for branding, and ₹15,000 for Essential ERP. Custom software is quoted as a fixed milestone fee after a requirements call.
            </p>
          </div>
          <div className="v2-card">
            <h2 className="text-lg font-black text-slate-950 mb-2">Proven Delivery &amp; Ownership</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              [CLIENT RESULT: e.g., turnaround time and measurable lead or efficiency outcome]. Every engagement includes written scope, NDA protection on request, and 100% source code ownership on final payment.
            </p>
          </div>
        </div>

        <div className="v2-card">
          <h2 className="text-2xl font-black text-slate-950 mb-4">What Happens After You Submit Your Inquiry</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-xs sm:text-sm text-slate-700">
            <li className="v2-card-sm">
              <strong className="block text-[#0055DA] mb-1">1. Review (Within 24h)</strong>
              A lead engineer reviews your selected plan, industry, and technical goals.
            </li>
            <li className="v2-card-sm">
              <strong className="block text-[#0055DA] mb-1">2. Discovery Call</strong>
              We align on features, integrations (Shopify, Tally, WhatsApp, CRM), and timelines on Google Meet or phone.
            </li>
            <li className="v2-card-sm">
              <strong className="block text-[#0055DA] mb-1">3. Fixed Quote</strong>
              You receive a written scope, stack recommendation, and fixed one-time milestone quote.
            </li>
            <li className="v2-card-sm">
              <strong className="block text-[#0055DA] mb-1">4. Sprint Build</strong>
              Weekly progress updates with staging previews in Next.js, WordPress, Shopify, or custom ERP/CRM.
            </li>
            <li className="v2-card-sm">
              <strong className="block text-[#0055DA] mb-1">5. Handover</strong>
              QA verification, launch, and full transfer of source code, repositories, and assets.
            </li>
          </ol>
        </div>

        <div className="v2-card">
          <h2 className="text-2xl font-black text-slate-950 mb-5">Common Pre-Sales Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {[
              {
                q: "How quickly will I hear back after submitting the form?",
                a: "We respond to every project inquiry within 24 hours on working days (Mon–Sat, 9 AM–6 PM IST), or faster via WhatsApp on +91 70218 27910.",
              },
              {
                q: "Do you work on fixed project fees or monthly retainers?",
                a: "We work primarily on fixed one-time project fees agreed in writing before work starts, so you are never locked into mandatory software subscriptions.",
              },
              {
                q: "Can we sign an NDA before sharing business workflows?",
                a: "Yes. Contracts and mutual Non-Disclosure Agreements (NDAs) are available on request before our technical scoping call.",
              },
              {
                q: "Do you work with clients outside Mumbai and India?",
                a: "Yes. While headquartered in Mira Bhayandar, Mumbai, we serve clients across India and international time zones in English via email, WhatsApp, and Google Meet.",
              },
              {
                q: "Who owns the source code and design files?",
                a: "You receive 100% ownership of the source code, database schemas, and design assets upon final milestone payment.",
              },
              {
                q: "What payment methods do you accept?",
                a: "Indian clients can pay via UPI or bank transfer (NEFT/RTGS/IMPS); international clients can pay via bank wire or Wise/Stripe depending on invoice currency.",
              },
            ].map((faq) => (
              <div key={faq.q} className="v2-card-sm">
                <h3 className="font-bold text-slate-950 mb-1.5">{faq.q}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">Working With International &amp; Remote Clients</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              While our core engineering team works out of Mira Bhayandar, Mumbai (Mon–Sat, 9:00 AM–6:00 PM IST), we regularly overlap with clients in the United States, United Kingdom, UAE, Singapore, and Australia. Every project has a single technical point of contact, written scope and milestones, NDA coverage on request, and weekly progress demos via Google Meet or Zoom.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              International invoices can be settled in USD, GBP, EUR, or AED via bank transfer or Wise, while Indian clients can pay in INR via UPI or NEFT/RTGS. Upon final milestone sign-off, all Git repositories, Figma source files, and cloud configurations transfer directly to your team.
            </p>
          </div>
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">Core Engineering Services &amp; Starting Budgets</h2>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <li><strong>Custom Website &amp; Next.js Builds:</strong> Starting at ₹2,999 one-time for Starter landing pages, ₹7,999 for Business sites, and ₹14,999 for custom dynamic web platforms.</li>
              <li><strong>Shopify &amp; E-Commerce Stores:</strong> Starting at ₹4,999 one-time for Starter Stores (up to 20 products), ₹9,999 for Growth Stores, and ₹19,999 for Enterprise Stores.</li>
              <li><strong>Branding &amp; Launch Packages:</strong> Starting at ₹9,999 one-time for logo, guidelines, social launch assets, and promo video creatives.</li>
              <li><strong>Custom ERP, CRM &amp; AI Automation:</strong> Essential ERP starts at ₹15,000 one-time; Professional ERP at ₹35,000; custom multi-branch and AI workflows quoted after discovery.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
