"use client";

import Image from "next/image";
import React from "react";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import { PhoneCall, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FEFEF3] text-[#111111]">
      <ScrollReveal>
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
      </ScrollReveal>

      <ScrollReveal>
        <section className="relative overflow-hidden bg-gradient-to-r from-[#1E6BFF] to-[#0055DA] text-white pt-12 sm:pt-16 pb-0">
          {/* Subtle technical blueprint grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255, 255, 255, 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 1px, transparent 1px)",
              backgroundSize: "4.5rem 4.5rem",
            }}
          />

          <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Side: Direct Contact + Two Corporate Models Cutout on Brand Blue */}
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
                      className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-bold text-base sm:text-lg transition-colors w-fit"
                    >
                      <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                        <PhoneCall className="w-4 h-4" />
                      </span>
                      <span>+91 70218 27910</span>
                    </a>

                    <a
                      href="mailto:contact@v2labsglobal.com"
                      className="inline-flex items-center gap-3 text-white hover:text-blue-100 font-semibold text-sm sm:text-base transition-colors w-fit"
                    >
                      <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                        <Mail className="w-4 h-4" />
                      </span>
                      <span>contact@v2labsglobal.com</span>
                    </a>

                    <div className="inline-flex items-center gap-3 text-blue-100 font-medium text-sm">
                      <span className="w-9 h-9 rounded-xl bg-white text-[#0055DA] flex items-center justify-center shrink-0 shadow-xs">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <span>Mira Bhayandar, Thane, India • Mon–Sat 9 AM–6 PM</span>
                    </div>
                  </div>
                </div>

                {/* Models Cutout anchored flush to bottom */}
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

              {/* Right Side: Project Scope Side Form */}
              <div className="order-1 lg:order-2 lg:col-span-7 pb-6 lg:pb-16 flex items-center">
                <div className="rounded-[2rem] border border-slate-200 bg-white text-[#111111] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,25,85,0.26)] w-full">
                  <ProjectInquiryForm variant="page" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
