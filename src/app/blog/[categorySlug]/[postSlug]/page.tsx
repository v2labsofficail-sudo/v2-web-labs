import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  absoluteUrl,
  siteConfig,
} from "@/lib/seo";
import { blogPosts, getPostBySlug, getPostsByCategory } from "@/lib/blog-data";
import { blogCategories } from "@/lib/site-data";
import BlogPostView from "@/components/BlogPostView";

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
      description: "V2 Labs Global engineering article.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${post.categorySlug}/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { categorySlug, postSlug } = await params;
  const post = getPostBySlug(postSlug);

  if (!post || post.categorySlug !== categorySlug) {
    notFound();
  }

  const categoryInfo = blogCategories.find((cat) => cat.slug === categorySlug);
  const relatedPosts = getPostsByCategory(categorySlug)
    .filter((p) => p.slug !== postSlug)
    .slice(0, 2)
    .map((rp) => ({
      slug: rp.slug,
      categorySlug: rp.categorySlug,
      title: rp.title,
      date: rp.date,
      coverImage: rp.coverImage,
      coverAlt: rp.coverAlt,
    }));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": absoluteUrl(`/blog/${post.categorySlug}/${post.slug}/#article`),
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.coverImage || "/logo-cover-v2labs.jpeg")],
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.categorySlug}/${post.slug}`),
    },
  };

  const breadcrumbsJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: categoryInfo?.name || "Category", path: `/blog/category/${post.categorySlug}` },
    { name: post.title, path: `/blog/${post.categorySlug}/${post.slug}` },
  ]);

  const faqJsonLd = post.faqs ? buildFaqJsonLd(post.faqs) : null;

  return (
    <>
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
      <BlogPostView
        post={post}
        categoryName={categoryInfo?.name ?? post.categorySlug.replace("-", " ")}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
