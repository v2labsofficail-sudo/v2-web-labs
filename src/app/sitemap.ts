import type { MetadataRoute } from "next";
import { absoluteUrl, publicRoutes } from "@/lib/seo";
import { blogCategories, pricingCategories } from "@/lib/site-data";
import { blogPosts } from "@/lib/blog-data";
import { caseStudies } from "@/lib/project-data";

const homepage = new Set<string>(["/"]);
const priorityRoutes = new Set<string>([
  "/",
  "/services",
  "/contact",
  "/blog",
  "/services/web-development",
  "/services/website-development",
  "/services/web-development/wordpress",
  "/services/web-development/shopify",
  "/services/web-development/ecommerce",
  "/services/ai-automation",
  "/services/erp-development",
  "/services/crm-development",
  "/services/saas-development",
  "/services/custom-software-development",
  "/services/seo-services",
  "/services/erp-crm",
  "/services/ui-ux-brand",
  "/services/digital-marketing",
  "/services/saas-product",
  "/services/video-motion",
  "/digital-marketing-agency-mira-bhayandar",
  "/locations/mira-bhayandar",
  "/locations/bhayandar",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const dynamicCategoryRoutes = blogCategories.map(
    (category) => `/blog/category/${category.slug}` as const
  );

  const dynamicPlansRoutes = pricingCategories.map(
    (category) => `/plans/${category.id}` as const
  );

  const dynamicWorkRoutes = caseStudies.map(
    (study) => `/work/${study.slug}` as const
  );

  const dynamicPostRoutes = blogPosts.map(
    (post) => `/blog/${post.categorySlug}/${post.slug}` as const
  );

  const allRoutes = Array.from(
    new Set([
      ...publicRoutes,
      ...dynamicCategoryRoutes,
      ...dynamicPlansRoutes,
      ...dynamicWorkRoutes,
      ...dynamicPostRoutes,
    ])
  );

  return allRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: now,
    changeFrequency: homepage.has(route) ? "weekly" : "monthly",
    priority: homepage.has(route) ? 1 : priorityRoutes.has(route) ? 0.9 : 0.7,
  }));
}
