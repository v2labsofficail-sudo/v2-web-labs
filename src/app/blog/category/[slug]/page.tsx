import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { blogCategories } from "@/lib/site-data";
import { getPostsByCategory } from "@/lib/blog-data";
import BlogCategoryView from "@/components/BlogCategoryView";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return blogCategories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = blogCategories.find((item) => item.slug === slug);

  if (!category) {
    return buildPageMetadata({
      title: "Blog Category",
      description: "V2 Labs Global blog category page.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: `${category.name} Articles`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = blogCategories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = getPostsByCategory(slug).map((post) => ({
    slug: post.slug,
    categorySlug: post.categorySlug,
    title: post.title,
    date: post.date,
    coverImage: post.coverImage,
    coverAlt: post.coverAlt,
  }));
  const breadcrumbData = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: category.name, path: `/blog/category/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
        }}
      />
      <BlogCategoryView category={category} posts={categoryPosts} />
    </>
  );
}
