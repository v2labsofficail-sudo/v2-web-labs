import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  buildPageMetadata, 
  buildBreadcrumbJsonLd, 
  buildFaqJsonLd, 
  absoluteUrl, 
  siteConfig 
} from "@/lib/seo";
import { blogPosts, getPostBySlug, getPostsByCategory } from "@/lib/blog-data";
import { blogCategories } from "@/lib/site-data";
import ScrollReveal from "@/components/ScrollReveal";
import BlogCard from "@/components/BlogCard";

type PostPageProps = {
  params: Promise<{
    categorySlug: string;
    postSlug: string;
  }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    categorySlug: post.categorySlug,
    postSlug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { postSlug } = await params;
  const post = getPostBySlug(postSlug);

  if (!post) {
    return buildPageMetadata({
      title: "Blog Post",
      description: "V2Labs Global blog article reader.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${post.categorySlug}/${post.slug}`,
    keywords: post.keywords,
    type: "article",
  });
}

// Mapping blog categories back to corresponding commercial services/plans for high-converting CTA prompts
const categoryCtaConfig = {
  "ai-automation": {
    serviceHref: "/services/ai-automation",
    planHref: "/plans",
    title: "AI Solutions & Workflow Automation",
    description: "Integrate custom autonomous LLM agents and semantic automation pipelines into your business operations.",
    btnText: "Explore AI Solutions"
  },
  "web-development": {
    serviceHref: "/services/web-platform",
    planHref: "/plans/web-development",
    title: "High-Performance Next.js Web Development",
    description: "Launch a conversion-focused, lightning-fast web experience built on the latest Next.js 15 capabilities.",
    btnText: "Explore Web Services"
  },
  "branding": {
    serviceHref: "/services/ui-ux-brand",
    planHref: "/plans/branding",
    title: "Conversion-Led UI/UX & Identity Systems",
    description: "Create standard-setting design systems, modern product visual storytelling, and high-impact layouts.",
    btnText: "Explore Brand Design"
  },
  "erp-crm": {
    serviceHref: "/services/erp-crm",
    planHref: "/plans/erp-crm",
    title: "Custom CRM & Internal Business Operations Platforms",
    description: "Streamline reporting, manage workforce hours, and save subscription seat-taxes with bespoke software systems.",
    btnText: "Explore ERP/CRM Solutions"
  },
  "digital-marketing": {
    serviceHref: "/services/digital-marketing",
    planHref: "/plans",
    title: "Enterprise SEO, GEO & Performance Search Strategy",
    description: "Secure placement in both traditional search rankings and generative engine summaries.",
    btnText: "Explore Growth Services"
  }
} as const;

export default async function BlogPostPage({ params }: PostPageProps) {
  const { categorySlug, postSlug } = await params;
  const post = getPostBySlug(postSlug);

  // Validation: Ensure post exists and categorySlug matches
  if (!post || post.categorySlug !== categorySlug) {
    notFound();
  }

  const categoryInfo = blogCategories.find((cat) => cat.slug === categorySlug);
  const relatedPosts = getPostsByCategory(categorySlug)
    .filter((p) => p.slug !== postSlug)
    .slice(0, 2);

  // 1. Structured Data: JSON-LD Article
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(`/blog/${post.categorySlug}/${post.slug}/#article`),
    "isPartOf": {
      "@id": absoluteUrl(`/blog/${post.categorySlug}/${post.slug}/#webpage`)
    },
    "headline": post.title,
    "description": post.excerpt,
    "image": [
      absoluteUrl(post.coverImage || "/logo-cover-v2labs.jpeg")
    ],
    "datePublished": new Date(post.date).toISOString(),
    "dateModified": new Date(post.date).toISOString(),
    "author": {
      "@type": "Person",
      "name": post.author.name,
      "jobTitle": post.author.role,
      "image": post.author.avatar
    },
    "publisher": {
      "@id": `${siteConfig.url}/#organization`
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.categorySlug}/${post.slug}`)
    },
    "keywords": post.keywords.join(", ")
  };

  // 2. Structured Data: JSON-LD Breadcrumbs
  const breadcrumbsJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: categoryInfo?.name || "Category", path: `/blog/category/${post.categorySlug}` },
    { name: post.title, path: `/blog/${post.categorySlug}/${post.slug}` }
  ]);

  // 3. Structured Data: JSON-LD FAQs (if present)
  const faqJsonLd = post.faqs ? buildFaqJsonLd(post.faqs) : null;

  const ctaInfo = categoryCtaConfig[post.categorySlug as keyof typeof categoryCtaConfig];

  return (
    <div className="bg-[#FEFEF3] min-h-screen text-slate-900 pb-24">
      {/* Injecting SEO Schema scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbsJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Editorial Header Area */}
      <div className="border-b border-slate-200/70">
        <ScrollReveal>
          <header className="max-w-5xl mx-auto px-6 pt-10 sm:pt-14 pb-8 sm:pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Back to Insights */}
              <div className="lg:col-span-3 pt-1">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0055DA] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 19L5 5m0 0v11m0-11h11" />
                  </svg>
                  <span>Back to Insights</span>
                </Link>
              </div>

              {/* Right Column: Title + Author / Category / Date Meta Row */}
              <div className="lg:col-span-9">
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-[#0055DA]/[0.06] px-3 py-1 text-[11px] font-bold text-[#0055DA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black tracking-tight leading-[1.12] text-slate-950 mb-7">
                  {post.title}
                </h1>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs sm:text-sm">
                  {/* Author */}
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-8 w-8 overflow-hidden rounded-full border border-slate-200 bg-white shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="font-bold text-slate-900">{post.author.name}</span>
                  </div>

                  {/* Category */}
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium">Category</span>
                    <Link
                      href={`/blog/category/${post.categorySlug}`}
                      className="font-bold text-slate-900 hover:text-[#0055DA] transition-colors"
                    >
                      {categoryInfo?.name ?? post.categorySlug.replace("-", " ")}
                    </Link>
                  </div>

                  {/* Date */}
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
        </ScrollReveal>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        {post.coverImage && (
          <ScrollReveal>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl sm:rounded-3xl mb-8 sm:mb-14 bg-slate-100 border border-slate-200/70 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.coverAlt ?? post.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </ScrollReveal>
        )}

        {/* Centered Narrow Reading Column */}
        <main className="max-w-[720px] mx-auto">
          <ScrollReveal delay={100}>
            <article
              className="text-slate-700 font-normal leading-[1.8] text-[1rem] sm:text-[1.06rem]
                         [&_h2]:text-2xl [&_h2]:sm:text-[1.65rem] [&_h2]:font-black [&_h2]:tracking-tight [&_h2]:text-slate-950 [&_h2]:mt-11 [&_h2]:mb-4 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-slate-200/70
                         [&_h3]:text-lg [&_h3]:sm:text-xl [&_h3]:font-extrabold [&_h3]:tracking-tight [&_h3]:text-slate-900 [&_h3]:mt-7 [&_h3]:mb-3
                         [&_p]:mb-5 [&_p]:text-slate-700
                         [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-5 [&_ul]:space-y-2
                         [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-5 [&_ol]:space-y-2
                         [&_li]:text-slate-700
                         [&_a]:text-[#0055DA] [&_a]:underline [&_a]:font-semibold hover:[&_a]:text-[#0044B3]
                         [&_blockquote]:border-l-4 [&_blockquote]:border-[#0055DA] [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-slate-700 [&_blockquote]:my-6 [&_blockquote]:font-medium
                         [&_strong]:font-bold [&_strong]:text-slate-950
                         [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.88em] [&_code]:font-semibold [&_code]:text-slate-900"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </ScrollReveal>

          {/* Dynamic FAQs Section */}
          {post.faqs && post.faqs.length > 0 && (
            <ScrollReveal delay={150}>
              <section className="mt-14 border-t border-slate-200/70 pt-10">
                <h2 className="text-2xl font-black text-slate-950 tracking-tight mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq, idx) => (
                    <div key={idx} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                      <h3 className="text-base font-extrabold text-slate-950 tracking-tight mb-2 flex items-start gap-2">
                        <span className="text-[#0055DA] font-bold">Q:</span>
                        <span>{faq.question}</span>
                      </h3>
                      <p className="text-sm font-medium text-slate-600 pl-6 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          )}

          {/* Contextual Commercial CTA Card */}
          {ctaInfo && (
            <ScrollReveal delay={180}>
              <div className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#0055DA]" />
                <p className="text-[0.68rem] font-extrabold uppercase tracking-widest text-[#0055DA] mb-2">
                  V2 Labs Global Solutions
                </p>
                <h3 className="text-xl font-black text-slate-950 leading-tight mb-2">
                  {ctaInfo.title}
                </h3>
                <p className="text-sm font-medium text-slate-600 leading-relaxed mb-6">
                  {ctaInfo.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={ctaInfo.serviceHref}
                    className="inline-flex items-center justify-center rounded-xl bg-[#0055DA] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0044B3] shadow-xs"
                  >
                    {ctaInfo.btnText}
                  </Link>
                  <Link
                    href={ctaInfo.planHref}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-slate-800 transition hover:border-slate-400"
                  >
                    View Pricing Plans
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}
        </main>
      </div>

      {/* Footer Related Articles Widget */}
      {relatedPosts.length > 0 && (
        <ScrollReveal delay={250}>
          <div className="max-w-5xl mx-auto px-6 border-t border-slate-200/70 mt-16 pt-14">
            <h2 className="text-xl font-black text-slate-950 tracking-tight mb-8">Related Insights</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedPosts.map((rPost) => (
                <BlogCard key={rPost.slug} post={rPost} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Back to Blog Hub link */}
      <div className="max-w-4xl mx-auto px-6 mt-12 text-center">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-sm font-black text-[#0055DA] hover:underline"
        >
          <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
          Back to all articles
        </Link>
      </div>

    </div>
  );
}
