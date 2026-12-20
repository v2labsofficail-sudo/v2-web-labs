import Link from "next/link";
import BlogCard, { type BlogCardPost } from "@/components/BlogCard";
import SpriteIcon from "@/components/SpriteIcon";
import type { BlogPost } from "@/lib/blog-data";

const categoryCtaConfig = {
  "ai-automation": {
    serviceHref: "/services/ai-automation",
    planHref: "/plans/web-development",
    title: "AI Solutions & Workflow Automation",
    description: "Integrate custom autonomous LLM agents and semantic automation pipelines into your business operations.",
    btnText: "Explore AI Solutions",
  },
  "web-development": {
    serviceHref: "/services/web-development",
    planHref: "/plans/web-development",
    title: "High-Performance Next.js Web Development",
    description: "Launch a conversion-focused, lightning-fast web experience built on modern Next.js capabilities.",
    btnText: "Explore Web Services",
  },
  branding: {
    serviceHref: "/services/ui-ux-brand",
    planHref: "/plans/branding",
    title: "Conversion-Led UI/UX & Identity Systems",
    description: "Create standard-setting design systems, modern product visual storytelling, and high-impact layouts.",
    btnText: "Explore Brand Design",
  },
  "erp-crm": {
    serviceHref: "/services/erp-crm",
    planHref: "/plans/erp-crm",
    title: "Custom CRM & Internal Business Operations Platforms",
    description: "Streamline reporting, manage workforce hours, and save subscription seat-taxes with bespoke software systems.",
    btnText: "Explore ERP/CRM Solutions",
  },
  "digital-marketing": {
    serviceHref: "/services/digital-marketing",
    planHref: "/plans/web-development",
    title: "Enterprise SEO, GEO & Performance Search Strategy",
    description: "Secure placement in both traditional search rankings and generative engine summaries.",
    btnText: "Explore Growth Services",
  },
} as const;

export default function BlogPostView({
  post,
  categoryName,
  relatedPosts,
}: {
  post: BlogPost;
  categoryName: string;
  relatedPosts: BlogCardPost[];
}) {
  const ctaInfo = categoryCtaConfig[post.categorySlug as keyof typeof categoryCtaConfig];

  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 pb-24">
      <div className="border-b border-slate-200/70">
        <header className="max-w-5xl mx-auto px-6 pt-10 sm:pt-14 pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-3 pt-1">
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0055DA]">
                <SpriteIcon id="arrow-left" className="w-4 h-4" />
                <span>Back to Insights</span>
              </Link>
            </div>
            <div className="lg:col-span-9">
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="v2-pill">{tag}</span>
                  ))}
                </div>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black tracking-tight leading-[1.12] text-slate-950 mb-7">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-medium">Category</span>
                  <Link href={`/blog/category/${post.categorySlug}`} className="font-bold text-slate-900 hover:text-[#0055DA]">
                    {categoryName}
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-medium">Date</span>
                  <span className="font-bold text-slate-900">{post.date}</span>
                </div>
                {post.readTime && (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium">Read</span>
                    <span className="font-bold text-slate-900">{post.readTime}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        {post.coverImage && (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl sm:rounded-3xl mb-8 sm:mb-14 bg-slate-100 border border-slate-200/70 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverImage} alt={post.coverAlt ?? post.title} className="h-full w-full object-cover object-center" />
          </div>
        )}

        <div className="max-w-[720px] mx-auto">
          <article
            className="text-slate-700 font-normal leading-[1.8] text-[1rem] sm:text-[1.06rem]
                       [&_h2]:text-2xl [&_h2]:sm:text-[1.65rem] [&_h2]:font-black [&_h2]:tracking-tight [&_h2]:text-slate-950 [&_h2]:mt-11 [&_h2]:mb-4 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-slate-200/70
                       [&_h3]:text-lg [&_h3]:sm:text-xl [&_h3]:font-extrabold [&_h3]:tracking-tight [&_h3]:text-slate-900 [&_h3]:mt-7 [&_h3]:mb-3
                       [&_p]:mb-5 [&_p]:text-slate-700
                       [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ul]:space-y-2
                       [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_ol]:space-y-2
                       [&_li]:text-slate-700
                       [&_a]:text-[#0055DA] [&_a]:underline [&_a]:font-semibold
                       [&_strong]:font-bold [&_strong]:text-slate-950"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-14 border-t border-slate-200/70 pt-10">
              <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="v2-card-sm bg-white">
                    <h3 className="text-base font-extrabold text-slate-950 mb-1.5">Q: {faq.question}</h3>
                    <p className="text-sm font-medium text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {ctaInfo && (
            <div className="mt-14 v2-card border-t-4 border-t-[#0055DA]">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-widest text-[#0055DA] mb-2">
                V2 Labs Global Solutions
              </p>
              <h3 className="text-xl font-black text-slate-950 leading-tight mb-2">{ctaInfo.title}</h3>
              <p className="text-sm font-medium text-slate-600 leading-relaxed mb-6">{ctaInfo.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link href={ctaInfo.serviceHref} className="rounded-xl bg-[#0055DA] px-5 py-3 text-xs font-bold text-white hover:bg-[#0044B3]">
                  {ctaInfo.btnText}
                </Link>
                <Link href={ctaInfo.planHref} className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-slate-800">
                  View Pricing Plans
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <div className="max-w-5xl mx-auto px-6 border-t border-slate-200/70 mt-16 pt-14">
          <h2 className="text-xl font-black text-slate-950 tracking-tight mb-8">Related Insights</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {relatedPosts.map((rPost) => (
              <BlogCard key={rPost.slug} post={rPost} />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 mt-12 text-center">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-black text-[#0055DA] hover:underline">
          <SpriteIcon id="arrow-left" className="w-4 h-4" />
          Back to all articles
        </Link>
      </div>
    </div>
  );
}
