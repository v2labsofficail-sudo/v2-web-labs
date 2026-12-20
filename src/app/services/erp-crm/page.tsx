"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import RelatedServiceLinks from "@/components/RelatedServiceLinks";
import AlternatingText from "@/components/AlternatingText";
import FaqSection from "@/components/FaqSection";
import SpriteIcon from "@/components/SpriteIcon";
import ErpCrmLiveFeed from "@/components/ErpCrmLiveFeed";
import { trackEvent } from "@/lib/analytics";

export default function ErpCrmPage() {
  const stats = [
    { value: "15+", label: "Systems Deployed" },
    { value: "1.2M+", label: "Daily Sync Actions" },
    { value: "99.99%", label: "Sync Accuracy Rate" },
    { value: "$500K+", label: "Client Overhead Saved" },
    { value: "Sub-200ms", label: "DB Query Latency" },
  ];

  const marqueeTech = [
    { name: "Next.js 16", desc: "Admin Interfaces", iconId: "react", color: "text-[#00D8FF]" },
    { name: "Retool Suite", desc: "Operations Dashboards", iconId: "grid", color: "text-[#1A1A1A]" },
    { name: "HubSpot API", desc: "Two-way Syncing", iconId: "hub", color: "text-[#FF7A59]" },
    { name: "Salesforce CLI", desc: "Enterprise Lead pipelines", iconId: "globe", color: "text-[#00A1E0]" },
    { name: "PostgreSQL", desc: "Encrypted Storages", iconId: "database", color: "text-[#336791]" },
    { name: "SAP Connector", desc: "Legacy Database Bridges", iconId: "pulse", color: "text-[#111111]" },
    { name: "Zoho API", desc: "Automation Workflows", iconId: "grid", color: "text-[#E61C24]" },
    { name: "Redis DB", desc: "Worker Queues", iconId: "bolt", color: "text-[#D82C20]" },
    { name: "Stripe Invoices", desc: "Financial billing bridges", iconId: "card", color: "text-[#635BFF]" },
    { name: "AWS Cloud", desc: "Secure Isolated VPCs", iconId: "layers", color: "text-[#FF9900]" },
  ];

  const systemsWeBuild = [
    {
      title: "Custom ERP Suites",
      desc: "Enterprise resource planning suites custom-crafted for specific, high-overhead internal operational workflows.",
      iconId: "database",
    },
    {
      title: "Lead Automation & CRMs",
      desc: "Instant Salesforce/HubSpot database sync tunnels, automated email drip sequencers, and lead score routers.",
      iconId: "users",
    },
    {
      title: "Inventory & Logistics",
      desc: "Real-time automated stock level monitoring, delivery tracking dispatch webhooks, and automatic parts ordering.",
      iconId: "truck",
    },
    {
      title: "HR & Payroll Portals",
      desc: "Role-based administrative permissions, digital timesheet audit approvals, and multi-tenant employee profiles.",
      iconId: "key",
    },
    {
      title: "Financial & Billing Engines",
      desc: "Automated custom PDF invoicing pipelines, Stripe subscription triggers, and company expense reporting grids.",
      iconId: "wallet",
    },
    {
      title: "Analytics Dashboards",
      desc: "High-legibility operations charts, daily active user monitors, and sub-second metrics ingestion pipelines.",
      iconId: "chart",
    },
    {
      title: "Customer Support Portals",
      desc: "Secure customer ticketing panels, automated response queue rules, and Gemini-based support assistants.",
      iconId: "shield",
    },
    {
      title: "Multi-system Data Syncs",
      desc: "Real-time sync networks linking legacy mainframes to modern administrative web portals on the edge.",
      iconId: "sync",
    },
  ];

  const archSteps = [
    {
      id: 1,
      title: "Client Interface",
      tech: "Next.js, Retool Custom, Tailwind CSS",
      desc: "Renders visual-first administrative portals, validates input parameters on client forms, and secures access with strict SSO triggers.",
    },
    {
      id: 2,
      title: "API Gateway & Middleware",
      tech: "GraphQL, JWT Token Validation, Rate Limiters",
      desc: "Handles payload encryption, intercepts external webhooks, runs rate filters, and distributes tasks safely.",
    },
    {
      id: 3,
      title: "Background Workers & Queues",
      tech: "Redis In-Memory, Node.js queue loops",
      desc: "Schedules heavy nightly sync audits, balances peak data spikes, and executes bulk CSV importing pipelines asynchronously.",
    },
    {
      id: 4,
      title: "Database & Replication",
      tech: "PostgreSQL RDS, SSL Encrypted tunnels",
      desc: "Structures normalized tabular views, hosts replicas for secure analytics reading, and stores encrypted audit logs.",
    },
    {
      id: 5,
      title: "Enterprise Cloud & Security",
      tech: "AWS VPC Isolation, HTTPS SSL, AWS KMS Keys",
      desc: "Runs systems inside highly secure virtual clouds with automated daily backups and locked IAM role keys.",
    },
  ];

  const timelineSteps = [
    { phase: "01", name: "Operational Auditing", desc: "Blueprinting existing database tables, identifying legacy operational bottlenecks, and mapping target API requirements." },
    { phase: "02", name: "Database Normalization", desc: "Designing robust relational ERDs, defining primary keys, and establishing data validation rules." },
    { phase: "03", name: "API & Webhook Design", desc: "Programming Zoho/HubSpot sync webhooks, setting up rate limits, and designing encrypted token headers." },
    { phase: "04", name: "Portal Development", desc: "Coding administrative layouts with high-legibility grids, permission toggles, and operations tables." },
    { phase: "05", name: "Safe Staging Data Migration", desc: "Running dry-run database migrations with strict checksum audits, verifying legacy historical imports." },
    { phase: "06", name: "Security Audit & Training", desc: "Executing role-based privilege checks, penetration testing data forms, and leading administrative staff training." },
    { phase: "07", name: "Zero-Downtime Deployment", desc: "Deploying secure AWS VPC containers, setting up webhook latency alarms, and tracking real-time status." },
  ];

  const capabilities = [
    "Webhook Automation",
    "Two-Way CRM Sync",
    "Role-Based Access (RBAC)",
    "Custom SQL Views",
    "Bulk CSV Importers",
    "PDF Invoice Engines",
    "Encrypted Databases",
    "SSO / SAML Logins",
    "Slack Alert Webhooks",
    "Audit Trail Logging",
  ];

  return (
    <div className="min-h-screen bg-[#FEFEF3] py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1240px] relative z-10">
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20 md:mb-28">
          <div className="lg:col-span-7 flex flex-col text-left items-start">
            <div className="inline-flex items-center gap-2 bg-[#635BFF]/[0.08] px-4 py-1.5 rounded-full text-xs font-black uppercase text-[#635BFF] tracking-[0.15em] mb-6 border border-[#635BFF]/20 shadow-[0_2px_10px_rgba(99,91,255,0.05)]">
              <span className="w-2 h-2 bg-[#635BFF] rounded-full animate-ping" />
              Enterprise Software &amp; Automation
            </div>
            <h1 className="text-[clamp(2.2rem,5.5vw,4.2rem)] font-black leading-[1.1] text-[#0F172A] mb-6 tracking-tight">
              Custom ERP &amp; CRM <AlternatingText italicLast>Software Development</AlternatingText>
            </h1>
            <p className="text-[#111111] text-base sm:text-[1.1rem] leading-[1.7] max-w-[620px] mb-8 font-medium">
              Eliminate compounding per-user licensing fees and fragmented spreadsheets. V2 Labs Global engineers custom ERP and CRM platforms designed around your exact Standard Operating Procedures—with native GST compliance, multi-warehouse sync, and 100% private database ownership.
            </p>

            {/* AEO DIRECT ANSWER BLOCK */}
            <div className="mb-8 p-4.5 sm:p-5 rounded-2xl bg-white border border-[#635BFF]/25 shadow-[0_4px_25px_rgba(99,91,255,0.06)] text-left w-full max-w-[640px]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#635BFF]" />
                <span className="text-[0.68rem] font-black uppercase text-[#635BFF] tracking-widest">AEO Direct Answer Summary</span>
              </div>
              <p className="text-slate-800 text-xs sm:text-[0.85rem] leading-relaxed font-normal">
                <strong>V2 Labs Global</strong> is an enterprise software development company delivering custom <strong>ERP (Enterprise Resource Planning)</strong> and <strong>CRM (Customer Relationship Management)</strong> systems for manufacturing, wholesale, and service enterprises across Mumbai, Thane, Bhayandar, and international markets. Our bespoke architectures provide zero per-seat licensing penalties, end-to-end workflow automation, and 100% proprietary code and data sovereignty.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                onClick={() => trackEvent("cta_click", { location: "service_hero_erp_crm", label: "Schedule Scoping Call" })}
                className="inline-flex items-center justify-center px-8 py-4 bg-[#0055DA] hover:bg-[#0044B3] shadow-[0_8px_25px_rgba(0,85,218,0.22)] text-white font-extrabold rounded-full transition-all duration-300 hover:scale-[1.02] text-[0.92rem] text-center cursor-pointer"
              >
                Schedule Scoping Call
              </Link>
              <a
                href="https://wa.me/917021827910?text=Hello%20V2%20Labs%20Global,%20I%20would%20like%20to%20consult%20on%20a%20Custom%20ERP%20/%20CRM%20system%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "service_hero_erp_crm" })}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold rounded-full transition-all duration-300 hover:scale-[1.02] shadow-[0_6px_20px_rgba(37,211,102,0.25)] text-[0.92rem] text-center cursor-pointer"
              >
                <SpriteIcon id="whatsapp" className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center justify-center px-7 py-4 bg-white border border-[#0055DA]/20 hover:border-[#0055DA]/50 text-slate-800 font-extrabold rounded-full transition-all duration-300 hover:bg-slate-50 shadow-sm text-[0.92rem] text-center cursor-pointer"
              >
                Data Pipeline
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="w-full max-w-[440px] rounded-3xl border border-[#635BFF]/10 bg-white shadow-[0_25px_60px_rgba(99,91,255,0.08)] overflow-hidden">
              <div className="flex items-center justify-between bg-white border-b border-slate-100 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ef4444]" />
                  <span className="w-3 h-3 rounded-full bg-[#eab308]" />
                  <span className="w-3 h-3 rounded-full bg-[#22c55e]" />
                </div>
                <div className="w-[180px] bg-white border border-slate-200/50 rounded-lg py-1 px-3 text-[0.62rem] text-[#111111] font-medium text-center truncate">
                  v2ops.labs/dashboard
                </div>
                <div className="w-3 h-3" />
              </div>

              <div className="p-5 text-left">
                <div className="flex justify-between items-center mb-5">
                  <div>
                    <h3 className="text-[0.65rem] font-extrabold uppercase text-[#94A3B8] tracking-widest leading-none mb-1">Operational Telemetry</h3>
                    <span className="text-[#0F172A] font-black text-[1.1rem]">System Control Portal</span>
                  </div>
                  <span className="text-[0.6rem] font-bold text-white bg-[#635BFF] px-2.5 py-0.5 rounded-full">Sync Active</span>
                </div>

                <div className="grid grid-cols-2 gap-3.5 mb-4">
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                    <span className="text-[0.62rem] font-bold uppercase text-[#94A3B8] tracking-wider block mb-1">Database Queries</span>
                    <span className="text-xl font-black text-[#0F172A]">2.48M/day</span>
                    <span className="text-[0.58rem] font-bold text-[#22c55e] block mt-0.5">&#9650; Sub-200ms lag</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                    <span className="text-[0.62rem] font-bold uppercase text-[#94A3B8] tracking-wider block mb-1">Integration Nodes</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                      <span className="text-xl font-black text-[#0F172A]">9 Online</span>
                    </div>
                    <span className="text-[0.58rem] font-bold text-[#94A3B8] block mt-0.5">HubSpot &amp; SF Connected</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-900 mb-5 relative overflow-hidden">
                  <span className="text-[0.62rem] font-bold uppercase text-[#635BFF] tracking-widest block mb-2.5">Live Lead Ingestion Queue</span>
                  <ErpCrmLiveFeed />
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <Image
                    src="/hero_man.png"
                    alt="Enterprise Database Architect at V2 Labs Global"
                    width={40}
                    height={40}
                    sizes="40px"
                    className="w-10 h-10 rounded-full object-cover filter grayscale border border-[#635BFF]/20 shadow-sm shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[0.78rem] font-black text-[#0F172A]">Enterprise Database Architect</p>
                    <p className="text-[0.62rem] font-bold text-[#94A3B8] uppercase tracking-wider">Infrastructure Engineering</p>
                  </div>
                  <div className="ml-auto w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Strip (single semantic pass, no duplicated DOM cards) */}
        <section className="py-8 bg-white rounded-3xl border border-slate-200/70 px-6 mb-20 md:mb-28">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {marqueeTech.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 p-3.5 bg-slate-50/70 border border-slate-100 rounded-2xl"
              >
                <span className={`w-9 h-9 bg-white rounded-xl shadow-xs flex items-center justify-center shrink-0 ${tech.color}`}>
                  <SpriteIcon id={tech.iconId} className="w-5 h-5" />
                </span>
                <div className="text-left min-w-0">
                  <span className="text-[0.82rem] font-black text-slate-900 block leading-tight truncate">{tech.name}</span>
                  <span className="text-[0.66rem] font-semibold text-slate-600 block mt-0.5 truncate">{tech.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT WE BUILD */}
        <section id="what-we-build" className="mb-20 md:mb-28">
          <div className="text-center mb-16">
            <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Enterprise Modules</p>
            <h2 className="text-2xl sm:text-3xl md:text-[2.6rem] font-extrabold text-[#0F172A] tracking-tight leading-none">
              What We Build
            </h2>
            <p className="text-[#111111] text-sm sm:text-base max-w-[600px] mx-auto mt-5 leading-relaxed">
              We engineer custom database environments, lead pipelines, and internal tools tailored for operation clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemsWeBuild.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-[24px] border border-black/[0.04] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#635BFF]/20 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#635BFF]/[0.08] text-[#635BFF] flex items-center justify-center border border-[#635BFF]/10 group-hover:bg-[#635BFF] group-hover:text-white transition-all duration-300 mb-5">
                    <SpriteIcon id={p.iconId} className="w-5 h-5" />
                  </div>
                  <h3 className="text-[1.05rem] text-[#0F172A] font-black tracking-tight mb-2 group-hover:text-[#635BFF] transition-colors">{p.title}</h3>
                  <p className="text-[#111111] text-xs leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section id="architecture" className="py-12 md:py-16 border-t border-b border-black/[0.04] mb-20 md:mb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col text-left items-start">
              <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Technical Integrity</p>
              <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-extrabold text-[#0F172A] tracking-tight leading-none mb-6">
                Built with scalable data pipelines from day one.
              </h2>
              <p className="text-[#111111] text-sm sm:text-base leading-[1.65] mb-10">
                Most agencies hide their technical designs. We map out robust databases engineered to scale. Our platforms feature isolated local variables, automated rate limit rules, TLS encrypted Postgres replication tunnels, and AWS virtual isolated clouds.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {["Encrypted Logs", "PostgreSQL Replicas", "JWT Verification", "AWS VPC Isolations", "Bulk Query Optimization"].map((tag) => (
                  <span key={tag} className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-[0.68rem] font-extrabold uppercase text-[#111111] tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 w-full flex flex-col gap-3">
              {archSteps.map((step) => (
                <div
                  key={step.id}
                  className="p-4.5 rounded-2xl border border-slate-200/80 bg-white hover:border-[#635BFF]/40 transition-all flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#635BFF]/[0.08] text-[#635BFF] flex items-center justify-center font-black text-xs shrink-0 mt-0.5">
                    {step.id}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-extrabold text-[0.88rem] text-[#0F172A] tracking-tight">{step.title}</h3>
                      <span className="text-[0.62rem] font-bold text-[#635BFF] bg-[#635BFF]/[0.05] px-1.5 py-0.5 rounded">{step.tech}</span>
                    </div>
                    <p className="text-[#111111] text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="process" className="mb-20 md:mb-28">
          <div className="text-center mb-16">
            <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Our Methodology</p>
            <h2 className="text-2xl sm:text-3xl md:text-[2.6rem] font-extrabold text-[#0F172A] tracking-tight leading-none">
              From Idea to System
            </h2>
            <p className="text-[#111111] text-sm sm:text-base max-w-[600px] mx-auto mt-5 leading-relaxed">
              A highly normalized integration lifecycle designed to guarantee database security and zero data loss.
            </p>
          </div>

          <div className="relative pl-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:border-l-2 before:border-dashed before:border-[#635BFF]/30 max-w-[850px] mx-auto">
            {timelineSteps.map((s) => (
              <div key={s.phase} className="relative flex items-start gap-4 mb-6 last:mb-0">
                <div className="absolute left-[-26px] w-9 h-9 rounded-full bg-white border-[3px] border-[#635BFF] flex items-center justify-center z-10">
                  <span className="text-[0.75rem] font-black text-[#635BFF] tracking-tighter">{s.phase}</span>
                </div>
                <div className="flex-1 p-5 rounded-2xl border border-slate-200/70 bg-white shadow-xs flex flex-col text-left">
                  <h3 className="text-[0.95rem] font-extrabold text-[#0F172A] tracking-tight mb-1">{s.name}</h3>
                  <p className="text-[#111111] text-xs leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="saas-features" className="mb-20 md:mb-28">
          <div className="text-center mb-12">
            <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Technical Checklist</p>
            <h2 className="text-2xl sm:text-3xl md:text-[2.6rem] font-extrabold text-[#0F172A] tracking-tight leading-none">
              System Capabilities
            </h2>
            <p className="text-[#111111] text-sm sm:text-base max-w-[600px] mx-auto mt-5 leading-relaxed">
              We construct all essential structural database features and compliance audits into our enterprise setups.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 max-w-[900px] mx-auto">
            {capabilities.map((feat) => (
              <div
                key={feat}
                className="px-5 py-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-3"
              >
                <span className="w-5 h-5 rounded-full bg-[#635BFF]/[0.1] flex items-center justify-center text-[0.65rem] font-black text-[#635BFF] shrink-0">
                  &#10003;
                </span>
                <span className="text-slate-800 font-extrabold text-sm tracking-tight">{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* STATS */}
        <section id="credibility" className="py-12 border-t border-black/[0.04] mb-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 items-center justify-center">
            {stats.map((st) => (
              <div key={st.label} className="flex flex-col items-center text-center p-3 rounded-2xl">
                <span className="text-3xl md:text-4xl font-black text-[#0F172A] tracking-tight mb-2 block">{st.value}</span>
                <span className="text-[0.68rem] font-extrabold uppercase text-[#111111] tracking-wider block max-w-[140px] leading-tight">{st.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARISON MATRIX */}
        <section id="comparison" className="mb-20 md:mb-28">
          <div className="text-center mb-12">
            <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Total Cost of Ownership &amp; ROI</p>
            <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-black text-[#0F172A] tracking-tight leading-tight">
              Custom Architecture vs. Off-The-Shelf SaaS Platforms
            </h2>
            <p className="text-[#111111] text-sm sm:text-base max-w-[650px] mx-auto mt-4 leading-relaxed font-medium">
              Why scaling enterprises and manufacturing hubs transition away from escalating per-seat licenses (Salesforce, Zoho, SAP) to private, proprietary software.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-5 px-6 text-xs font-black text-slate-900 uppercase tracking-wider">Evaluation Vector</th>
                  <th className="py-5 px-6 text-xs font-black text-slate-500 uppercase tracking-wider">Off-the-Shelf SaaS (Zoho / Salesforce / SAP)</th>
                  <th className="py-5 px-6 text-xs font-black text-[#0055DA] uppercase tracking-wider bg-[#0055DA]/[0.04]">V2 Labs Global Custom Architecture</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">Per-User Licensing Cost</td>
                  <td className="py-4.5 px-6 text-slate-600">Perpetual monthly per-seat fees that escalate rapidly as team headcount grows.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; ₹0 Per-Seat Fee.</span> Unlimited users with zero recurring license penalties.
                  </td>
                </tr>
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">Standard Operating Procedure Fit</td>
                  <td className="py-4.5 px-6 text-slate-600">Forces your operations to adapt to rigid, pre-built templates and generic modules.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; 100% Bespoke.</span> Code and database schemas tailored specifically to your workflows.
                  </td>
                </tr>
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">Data Ownership &amp; Privacy</td>
                  <td className="py-4.5 px-6 text-slate-600">Company data resides in shared multi-tenant clouds subject to external vendor terms.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; 100% Data Sovereignty.</span> Deployed in your private AWS VPC / cloud with full database access.
                  </td>
                </tr>
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">Indian Compliance &amp; GST Sync</td>
                  <td className="py-4.5 px-6 text-slate-600">Requires expensive third-party connector plugins and manual monthly reconciliation.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; Native Automation.</span> Automated GST e-invoicing, E-way bills, and Tally sync built-in.
                  </td>
                </tr>
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">System Customization &amp; APIs</td>
                  <td className="py-4.5 px-6 text-slate-600">Strict API rate limits, vendor sandboxes, and developer lock-in.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; Open Architecture.</span> High-throughput REST/GraphQL webhooks and AI integrations.
                  </td>
                </tr>
                <tr>
                  <td className="py-4.5 px-6 font-black text-slate-900">Intellectual Property Rights</td>
                  <td className="py-4.5 px-6 text-slate-600">You rent software; the vendor owns the source code and platform features.</td>
                  <td className="py-4.5 px-6 font-bold text-slate-900 bg-[#0055DA]/[0.02]">
                    <span className="text-emerald-600 font-black">&#10003; Full IP Ownership.</span> All custom source code and database repositories belong to your business.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* REGIONAL & INDUSTRY SOLUTIONS */}
        <section id="industries" className="mb-20 md:mb-28">
          <div className="text-center mb-12">
            <p className="text-[#635BFF] font-extrabold uppercase text-[0.8rem] tracking-[0.15em] mb-4">Regional Business Solutions</p>
            <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-black text-[#0F172A] tracking-tight leading-tight">
              Engineered for Core Industrial &amp; Commercial Corridors
            </h2>
            <p className="text-[#111111] text-sm sm:text-base max-w-[650px] mx-auto mt-4 leading-relaxed font-medium">
              We understand the local operating realities of businesses across Bhayandar, Thane, and the Greater Mumbai Metropolitan Region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-[#635BFF]/[0.08] text-[#635BFF] text-[0.68rem] font-black uppercase tracking-wider rounded-md mb-4">
                  Bhayandar &amp; Vasai Corridor
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-3">Manufacturing, Fabrication &amp; Hardware</h3>
                <p className="text-[#111111] text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  Tailored solutions for local factories, sheet metal fabricators, plastics manufacturers, and export units.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700 font-semibold mb-6">
                  <li>&#10004; Multi-level Bill of Materials (BOM)</li>
                  <li>&#10004; Shop-floor batch production &amp; job cards</li>
                  <li>&#10004; Multi-godown stock replenishment &amp; scrap tracking</li>
                  <li>&#10004; Automated GST e-way bill &amp; e-invoicing generation</li>
                </ul>
              </div>
              <Link href="/locations/bhayandar" className="text-xs font-bold text-[#0055DA] hover:underline">
                Explore Local Manufacturing Systems &rarr;
              </Link>
            </div>

            <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-[#0055DA]/[0.08] text-[#0055DA] text-[0.68rem] font-black uppercase tracking-wider rounded-md mb-4">
                  Thane &amp; Mira Bhayandar Hubs
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-3">Real Estate, Clinics &amp; Professional Services</h3>
                <p className="text-[#111111] text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  High-converting lead management and client operations engines designed for service agencies and high-velocity sales teams.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700 font-semibold mb-6">
                  <li>&#10004; Real-time multi-channel lead ingestion (Meta, Google Ads, Portals)</li>
                  <li>&#10004; Automated WhatsApp qualification &amp; follow-up cadences</li>
                  <li>&#10004; Channel partner / broker commission management</li>
                  <li>&#10004; Strict role-based permissions (sales agent vs manager view)</li>
                </ul>
              </div>
              <Link href="/locations/mira-bhayandar" className="text-xs font-bold text-[#0055DA] hover:underline">
                Explore Service &amp; Sales CRM Systems &rarr;
              </Link>
            </div>

            <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-emerald-500/[0.08] text-emerald-600 text-[0.68rem] font-black uppercase tracking-wider rounded-md mb-4">
                  Greater Mumbai &amp; Logistics
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-3">Wholesale, Trading &amp; B2B Distribution</h3>
                <p className="text-[#111111] text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  High-throughput inventory synchronization and automated financial reconciliation for FMCG, pharmaceuticals, and industrial suppliers.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700 font-semibold mb-6">
                  <li>&#10004; Sub-second multi-warehouse inventory visibility</li>
                  <li>&#10004; Customer-specific pricing tiers and automated credit limits</li>
                  <li>&#10004; Dispatch order validation &amp; courier API tracking</li>
                  <li>&#10004; Tally ERP 9 / Prime two-way data reconciliation</li>
                </ul>
              </div>
              <Link href="/contact" className="text-xs font-bold text-[#0055DA] hover:underline">
                Consult on Distribution Architecture &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR & PRICING LOGIC */}
        <section id="pricing-logic" className="mb-20 md:mb-28 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-3">Who Custom ERP &amp; CRM Is Built For</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Custom ERP and CRM software is built for founders, plant managers, and operations heads whose teams have outgrown Excel sheets or are frustrated by compounding per-seat SaaS renewals.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <li><strong>Manufacturing &amp; Trading SMEs:</strong> Teams tracking multi-godown stock, raw material BOM, vendor POs, and GST/Tally billing.</li>
              <li><strong>High-Velocity Sales Teams:</strong> Agencies, clinics, and real estate teams routing Meta, Google, and WhatsApp leads automatically.</li>
              <li><strong>Multi-Branch Operators:</strong> Companies needing role-based approvals, staff attendance, and unified executive reporting without seat limits.</li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-3">Fixed One-Time Pricing &amp; Proof Points</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              We build on fixed milestone pricing so your software budget stays predictable. Starting packages include Essential ERP (₹15,000 one-time) and Professional ERP (₹35,000 one-time), while multi-branch enterprise systems are scoped after a technical workflow audit.
            </p>
            <div className="space-y-2 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200/70 rounded-2xl p-4">
              <p><strong>Operational Time Saved:</strong> [CLIENT RESULT: e.g., weekly staff hours saved after automating stock &amp; invoice sync]</p>
              <p><strong>License Fee Savings:</strong> [CLIENT RESULT: e.g., 3-year SaaS subscription cost avoided for a growing sales/ops team]</p>
              <p><strong>Full Ownership:</strong> Complete source code, PostgreSQL schema, and private cloud setup handed over at launch.</p>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="cta-enterprise" className="mb-20 md:mb-28 relative">
          <div className="relative rounded-[40px] bg-white p-10 sm:p-16 text-center text-slate-900 overflow-hidden shadow-sm border border-slate-200/80">
            <div className="relative z-10 max-w-[720px] mx-auto">
              <span className="inline-block bg-[#0055DA]/[0.08] text-[#0055DA] border border-[#0055DA]/20 font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                Direct Engineering Partnership
              </span>

              <h2 className="text-2xl sm:text-[2.5rem] font-black tracking-tight leading-tight mb-5 text-slate-950">
                Eliminate Software Lock-In &amp; Automate Your <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">Operations</em>
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-8 font-medium">
                Speak directly with an enterprise database architect. We evaluate your operational bottlenecks, calculate your 3-year Total Cost of Ownership savings, and outline a phased deployment roadmap.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Link
                  href="/contact"
                  onClick={() => trackEvent("cta_click", { location: "service_bottom_erp_crm", label: "Book Technical Scoping Call" })}
                  className="inline-flex w-full sm:w-auto items-center justify-center px-9 py-4 bg-[#0055DA] hover:bg-[#0044B3] shadow-[0_6px_25px_rgba(0,85,218,0.35)] text-white font-extrabold rounded-full transition-all duration-300 hover:scale-[1.02] text-xs uppercase tracking-widest"
                >
                  Book Technical Scoping Call
                </Link>
                <a
                  href="https://wa.me/917021827910?text=Hello%20V2%20Labs%20Global,%20I%20would%20like%20to%20consult%20on%20a%20Custom%20ERP%20/%20CRM%20system%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { location: "service_bottom_erp_crm" })}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold rounded-full transition-all duration-300 hover:scale-[1.02] shadow-[0_6px_20px_rgba(37,211,102,0.3)] text-xs uppercase tracking-widest"
                >
                  <SpriteIcon id="whatsapp" className="w-4 h-4" />
                  Instant WhatsApp Consultation
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-[0.72rem] text-slate-500 font-semibold">
                <span>&#10003; Mutual Non-Disclosure Agreement (NDA) Protected</span>
                <span>&#10003; Direct Technical Architecture Lead (No Sales Middlemen)</span>
                <span>&#10003; Comprehensive Systems &amp; Data Feasibility Audit</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="mb-20 md:mb-28">
          <FaqSection items={[
            {
              question: "What is custom ERP and CRM software development?",
              answer: "Custom ERP and CRM development involves engineering bespoke, proprietary software architectures designed specifically around an organization's unique operational workflows, data structures, and business logic. Unlike off-the-shelf software with rigid templates, custom systems offer zero per-seat licensing fees, total data ownership, and seamless integration with existing tools.",
            },
            {
              question: "How much does custom ERP/CRM development cost for an enterprise or SME?",
              answer: "Custom ERP and CRM investments depend on scope, database complexity, workflow automation, and third-party integrations. Foundational modular systems typically range between ₹1,50,000 to ₹3,50,000, while multi-warehouse, automated enterprise platforms with advanced role-based access control and legacy migrations range from ₹5,00,000 to ₹15,00,000+ with zero ongoing user license penalties.",
            },
            {
              question: "Why choose custom ERP/CRM over off-the-shelf platforms like Zoho, Salesforce, or SAP?",
              answer: "Off-the-shelf platforms impose compounding monthly per-user subscription fees, lock proprietary data inside third-party ecosystems, and force teams to adapt to rigid interfaces. A custom ERP/CRM engineered by V2 Labs Global eliminates recurring per-seat licensing, adapts 100% to your company's Standard Operating Procedures (SOPs), and provides complete IP and source code ownership.",
            },
            {
              question: "Can custom ERP integrate with GST, e-invoicing, and Indian accounting workflows?",
              answer: "Yes. V2 Labs Global builds native integrations with GST portals, automated e-invoicing, E-way bill generation, Tally data synchronization, and payment gateways like Razorpay, ensuring seamless regulatory compliance for Indian and international trade.",
            },
            {
              question: "How long does it take to deploy a custom ERP or CRM system?",
              answer: "Development typically follows an agile, phased delivery model. Core functional modules (MVP) are deployed within 4 to 6 weeks for user validation. Complete enterprise-wide multi-module architectures with data migration, QA stress testing, and staff onboarding are deployed in 10 to 16 weeks.",
            },
            {
              question: "Who owns the source code and database in a custom V2 Labs Global deployment?",
              answer: "The client retains 100% intellectual property (IP), source code, and database ownership. Systems are deployed directly inside the client's private cloud infrastructure (AWS, DigitalOcean, or private VPC), guaranteeing zero vendor lock-in.",
            },
          ]} />
        </section>

        <RelatedServiceLinks
          currentSlug="erp-crm"
          heading="Guide ERP and CRM visitors into neighboring commercial pages"
          description="Operations-focused users often need CRM delivery, AI automation, SaaS layers, and digital marketing support together. This cross-link block keeps those paths visible."
        />
      </div>
    </div>
  );
}
