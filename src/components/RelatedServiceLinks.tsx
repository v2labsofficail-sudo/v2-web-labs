"use client";

import Link from "next/link";
import { serviceItems } from "@/lib/site-data";

type RelatedServiceLinksProps = {
  currentSlug?: string;
  heading?: string;
  description?: string;
};

export default function RelatedServiceLinks({
  currentSlug,
  heading = "Explore related services",
  description = "Move across our web, software, AI, and growth engineering tracks.",
}: RelatedServiceLinksProps) {
  const items = serviceItems.filter((service) => service.slug !== currentSlug);

  return (
    <section className="mt-14 v2-card">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0055DA]">Related Services</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900">{heading}</h2>
      <p className="mt-2 max-w-3xl text-sm text-slate-700 leading-relaxed">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2.5 text-sm font-bold">
        <Link href="/" className="rounded-full border border-slate-200 px-4 py-2 text-slate-700 hover:border-slate-900">Home</Link>
        <Link href="/services" className="rounded-full bg-slate-900 px-4 py-2 text-white hover:bg-[#0055DA]">All Services</Link>
        <Link href="/plans/web-development" className="rounded-full border border-slate-200 px-4 py-2 text-slate-700 hover:border-slate-900">Pricing Plans</Link>
        <Link href="/contact" className="rounded-full border border-slate-200 px-4 py-2 text-slate-700 hover:border-slate-900">Contact Sales</Link>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {items.map((service) => (
          <Link key={service.slug} href={service.href} className="v2-card-sm hover:border-[#0055DA]/40 transition-colors">
            <div className="text-sm font-black text-slate-900">{service.navLabel}</div>
            <div className="text-xs text-slate-600 mt-1">{service.summary}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
