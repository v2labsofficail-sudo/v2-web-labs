"use client";

import Link from "next/link";
import RelatedServiceLinks from "@/components/RelatedServiceLinks";
import AlternatingText from "@/components/AlternatingText";
import SpriteIcon from "@/components/SpriteIcon";
import type { CaseStudy } from "@/lib/project-data";

export default function CaseStudyView({ project }: { project: CaseStudy }) {
  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 font-Outfit relative overflow-hidden pb-24">
      <div className="max-w-[1100px] mx-auto px-6 pt-16">
        <header className="mb-14">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="v2-pill">{project.category}</span>
            <span className="text-xs font-black uppercase text-slate-700 bg-white px-3.5 py-1.5 rounded-full border border-slate-200">
              {project.badge}
            </span>
          </div>

          <h1 className="text-[2.5rem] sm:text-[4rem] font-black leading-[1.08] text-slate-900 tracking-tight mb-6 max-w-[850px]">
            {project.title}: <AlternatingText italicLast>Engineering Case Study</AlternatingText>
          </h1>

          <p className="text-[#111111] text-base sm:text-lg leading-[1.8] max-w-[800px] font-medium mb-8">
            {project.desc}
          </p>

          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0055DA]/5 border border-[#0055DA]/15">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-sm font-black text-slate-800 uppercase tracking-tight">
              Outcome Metric: {project.stat}
            </span>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="v2-card">
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-3">Client Problem</h2>
            <p className="text-[#2A2A2A] text-sm sm:text-base leading-relaxed font-medium">{project.clientProblem}</p>
          </div>
          <div className="v2-card">
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-3">Business Challenge</h2>
            <p className="text-[#2A2A2A] text-sm sm:text-base leading-relaxed font-medium">{project.businessChallenge}</p>
          </div>
        </section>

        <section className="mb-14 v2-card bg-[#F8FAFC]">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] mb-4">Our Solution &amp; Engineering Approach</h2>
          <p className="text-[#111111] text-base leading-relaxed font-medium mb-8 max-w-4xl">{project.solution}</p>
          <h3 className="text-lg font-black text-slate-800 mb-5">System Architecture &amp; Data Flow</h3>
          <ol className="space-y-4 max-w-[850px]">
            {project.architecture.map((step, idx) => (
              <li key={idx} className="v2-card-sm bg-white flex items-start gap-4">
                <span className="font-black text-xs text-[#0055DA] bg-[#0055DA]/10 px-2.5 py-1 rounded-lg shrink-0">0{idx + 1}</span>
                <span className="text-slate-800 text-xs sm:text-sm leading-relaxed font-semibold">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          <div className="v2-card">
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-5">Technology Stack</h2>
            <div className="space-y-5">
              {Object.entries(project.techStack).map(([group, techs]) => (
                <div key={group}>
                  <h3 className="text-xs font-black uppercase text-slate-500 tracking-wider mb-2">{group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-slate-50 border border-slate-200 font-mono text-xs font-bold text-[#111111] rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="v2-card">
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] mb-5">Development Process</h2>
            <ol className="space-y-3">
              {project.process.map((stage, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-lg bg-[#0055DA]/10 font-bold text-xs text-[#0055DA] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-[#2A2A2A] text-xs sm:text-sm font-semibold leading-relaxed">{stage}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="v2-card">
            <h3 className="text-lg font-black text-slate-900 mb-3">Key Features</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#2A2A2A]">
              {project.features.map((feat, i) => (
                <li key={i}>&#10003; {feat}</li>
              ))}
            </ul>
          </div>
          <div className="v2-card">
            <h3 className="text-lg font-black text-slate-900 mb-3">Performance Metrics</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#2A2A2A]">
              {project.performance.map((perf, i) => (
                <li key={i}>&#10003; {perf}</li>
              ))}
            </ul>
          </div>
          <div className="v2-card">
            <h3 className="text-lg font-black text-slate-900 mb-3">Business Outcomes</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#2A2A2A]">
              {project.outcomes.map((out, i) => (
                <li key={i}>&#10003; {out}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">Who This Architecture Fits</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Systems like {project.title} are built for product founders, operations teams, and growing SMEs replacing expensive per-seat SaaS subscriptions or slow legacy portals with proprietary software they own completely.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 v2-card-sm leading-relaxed">
              <strong>Verified Benchmark Note:</strong> [CLIENT RESULT: e.g., post-launch performance, uptime, and cost-saving outcome measured after production rollout].
            </p>
          </div>
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">Engagement &amp; Pricing Model</h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              We deliver custom {project.category.toLowerCase()} engagements on fixed milestone pricing—agreed in writing before sprint 1 begins—with weekly staging demos, automated testing, and zero recurring vendor license fees.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li><strong>Ownership:</strong> 100% Git source code, database schema, and cloud setup transferred on final payment.</li>
              <li><strong>Related Track:</strong> Built by our {project.serviceName} engineering practice in Mumbai.</li>
            </ul>
            <p className="text-sm text-slate-700 leading-relaxed mt-3">
              Beyond initial launch, every system is engineered with clean TypeScript interfaces, documented API endpoints, automated regression checks, and zero per-seat vendor lock-in.
            </p>
          </div>
        </section>

        <section className="mb-14 v2-card">
          <h2 className="text-xl font-black text-slate-950 mb-4">Project Implementation FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {[
              {
                q: `How long does a build like ${project.title} typically take?`,
                a: "Focused MVP architectures launch in 4 to 8 weeks across structured two-week sprints, while full multi-integration platforms roll out in 8 to 14 weeks.",
              },
              {
                q: "Can you adapt this architecture to our existing workflows and APIs?",
                a: "Yes. Every database schema, role permission, and webhook bridge (Google, Microsoft, Razorpay, Stripe, WhatsApp, or ERP) is customized to your operational rules.",
              },
              {
                q: "Do we own the source code and cloud environment?",
                a: "Yes. All source code, Figma UI files, and deployment scripts belong 100% to your company with zero lock-in.",
              },
              {
                q: "How is pricing structured for similar custom software projects?",
                a: "We quote fixed one-time milestone fees after a technical discovery session so your budget is predictable from day one.",
              },
            ].map((faq) => (
              <div key={faq.q} className="v2-card-sm">
                <h3 className="font-bold text-slate-950 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 v2-card text-center py-10">
          <span className="v2-pill mb-4">System Integration Success</span>
          <h2 className="text-2xl sm:text-[2.2rem] font-black tracking-tight mb-4 text-slate-950">
            Interested in building a similar <em className="font-serif italic font-normal text-[#0055DA]">solution?</em>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mb-8 font-semibold max-w-[600px] mx-auto">
            Explore our main services in{" "}
            <Link href={project.serviceLink} className="text-[#0055DA] hover:underline font-bold">{project.serviceName}</Link>{" "}
            or schedule a custom project blueprint review with our engineers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="px-10 py-4 bg-[#0055DA] hover:bg-[#0044B3] text-white font-extrabold rounded-full text-xs uppercase tracking-widest">
              Discuss Your Project
            </Link>
            <Link href="/work" className="px-10 py-4 bg-slate-50 border border-slate-300 text-slate-800 font-extrabold rounded-full text-xs uppercase tracking-widest">
              See All Case Studies
            </Link>
          </div>
        </section>

        <RelatedServiceLinks currentSlug="saas-product" />

        <div className="text-center mt-10">
          <Link href="/work" className="inline-flex items-center gap-2 text-xs font-black uppercase text-slate-500 hover:text-[#0055DA] tracking-widest">
            <SpriteIcon id="arrow-left" className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
