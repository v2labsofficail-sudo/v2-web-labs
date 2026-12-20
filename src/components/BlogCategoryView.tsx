"use client";

import Link from "next/link";
import BlogCard, { type BlogCardPost } from "@/components/BlogCard";
import SpriteIcon from "@/components/SpriteIcon";
import type { BlogCategory } from "@/lib/site-data";

export default function BlogCategoryView({
  category,
  posts,
}: {
  category: BlogCategory;
  posts: BlogCardPost[];
}) {
  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 pb-20">
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0055DA] mb-3">
          Category
        </p>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-slate-900">
          {category.name}
        </h1>
        <p className="mt-4 max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed font-semibold">
          {category.description}
        </p>
        {category.introParagraphs && category.introParagraphs.length > 0 && (
          <div className="mt-6 max-w-4xl space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed v2-card">
            {category.introParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-8">
        {posts.length === 0 ? (
          <div className="v2-card text-center">
            <SpriteIcon id="doc" className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-black text-slate-800">No articles in this category yet</h3>
            <p className="mt-2 text-sm font-semibold max-w-md mx-auto text-slate-500">
              Our team is currently drafting insights for this category. Discover our relevant services in the meantime.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href={category.relatedServiceHref} className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0055DA]">
                Visit related service
              </Link>
              <Link href="/blog" className="inline-flex items-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 hover:border-[#0055DA]">
                Back to Blog Hub
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="grid gap-x-7 gap-y-11 md:grid-cols-2 lg:grid-cols-3 mb-12">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            <div className="v2-card border-l-4 border-l-[#0055DA]">
              <div className="md:flex md:items-center md:justify-between gap-6">
                <div className="max-w-2xl">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Need custom implementation of these concepts?
                  </h2>
                  <p className="mt-2 text-sm sm:text-base font-semibold text-slate-600 leading-relaxed">
                    We turn technical strategy into production business systems built on fixed one-time pricing.
                  </p>
                </div>
                <div className="mt-6 md:mt-0 flex flex-wrap gap-3 shrink-0">
                  <Link href={category.relatedServiceHref} className="inline-flex items-center rounded-full bg-[#0055DA] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0044B3]">
                    View Service Capabilities
                  </Link>
                  <Link href="/contact" className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-slate-800">
                    Speak with an Expert
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">
              How We Implement {category.name} Solutions
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              We follow a fixed one-time project model: workflow discovery, architecture blueprint, modular build in TypeScript, Next.js, Node.js, or Python, staging validation, and complete code handover. Whether you are automating WhatsApp lead qualification, building a custom Next.js portal, or replacing recurring SaaS subscriptions, every milestone is agreed in writing before engineering begins.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Our Mumbai engineering team works directly with founders and operations heads across India, the US, UK, and UAE in English, Hindi, Marathi, and Gujarati—delivering weekly staging demos and full documentation.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 v2-card-sm">
              <strong>Delivery Benchmark:</strong> [CLIENT RESULT: e.g., hours saved per week or response-time improvement after workflow automation]. 100% source code, prompts, and schemas transfer to you upon completion.
            </p>
          </div>
          <div className="v2-card">
            <h2 className="text-xl font-black text-slate-950 mb-3">
              Common {category.name} Questions
            </h2>
            <dl className="space-y-3 text-xs sm:text-sm">
              <div>
                <dt className="font-bold text-slate-950">How do I estimate budget and timeline?</dt>
                <dd className="text-slate-600">Focused single-workflow builds launch in 2–4 weeks with a fixed one-time scope agreed in writing before engineering begins.</dd>
              </div>
              <div>
                <dt className="font-bold text-slate-950">Do we own the code and prompts/workflows?</dt>
                <dd className="text-slate-600">Yes. Full source code, API connectors, and database schemas belong 100% to your company with zero recurring software tax.</dd>
              </div>
              <div>
                <dt className="font-bold text-slate-950">Is business data kept private when using AI or cloud APIs?</dt>
                <dd className="text-slate-600">Yes. We configure zero-data-retention enterprise API endpoints, role-based access control, and encrypted PostgreSQL storage inside your cloud account.</dd>
              </div>
              <div>
                <dt className="font-bold text-slate-950">Can you integrate with existing CRM, WhatsApp, or Tally tools?</dt>
                <dd className="text-slate-600">Yes. We build direct webhook bridges for WhatsApp Business Cloud API, HubSpot, Zoho, Shopify, Razorpay, and Tally Prime.</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 v2-card">
          <h2 className="text-xl font-black text-slate-950 mb-3">
            Who Benefits Most From Practical {category.name} Engineering
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Small and mid-sized businesses often hesitate to invest in {category.name.toLowerCase()} because agency retainers feel unpredictable. By isolating high-friction operational bottlenecks first—such as slow lead response times, manual invoice entry, fragmented inventory updates, or sluggish landing pages—teams see measurable payback within the first quarter without over-engineering.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">
            Every engineering article in this hub documents real technical trade-offs, production architectures in Next.js, TypeScript, Node.js, PostgreSQL, and Python, and fixed one-time project pricing ranges rather than vague hype. Whether you are evaluating custom AI WhatsApp qualification, structured PostgreSQL RAG pipelines, or ERP automation bridges, our guides are built for founders, CTOs, and operations leaders comparing long-term total cost of ownership.
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            Explore the articles above for step-by-step cost breakdowns, architecture comparisons, and implementation checklists, or review our transparent <Link href="/plans/web-development" className="text-[#0055DA] underline font-semibold">one-time pricing plans</Link> and <Link href={category.relatedServiceHref} className="text-[#0055DA] underline font-semibold">{category.name} service page</Link> when you are ready to scope your project.
          </p>
        </div>
      </section>
    </div>
  );
}
