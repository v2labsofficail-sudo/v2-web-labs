import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";
import { pricingCategories } from "@/lib/site-data";
import PlansClient from "../PlansClient";

type PlansCategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export async function generateStaticParams() {
  return pricingCategories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({
  params,
}: PlansCategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = pricingCategories.find((item) => item.id === categoryId);

  if (!category) {
    return buildPageMetadata({
      title: "Pricing Plans",
      description: "Explore our flexible and transparent pricing plans.",
      path: "/plans",
    });
  }

  // Set category-specific, optimized title and description for SEO rankings
  let title = `${category.name} Pricing Plans`;
  let description = category.description;

  if (categoryId === "web-development") {
    title = "Website Development Pricing Plans";
    description = "Fixed one-time website development plans starting from ₹2,999. Compare Business and Premium tiers built for speed and SEO.";
  } else if (categoryId === "branding") {
    title = "Startup Branding Packages & Pricing";
    description = "From logo identity and brand guidelines to social creatives and motion launch kits on clear fixed one-time pricing.";
  } else if (categoryId === "ecommerce") {
    title = "E-Commerce Store Setup Pricing";
    description = "Fixed one-time e-commerce store setup plans starting at ₹4,999—covering Starter, Growth, and Enterprise Shopify or Next.js stores.";
  } else if (categoryId === "erp-crm") {
    title = "Custom ERP & CRM Pricing Plans";
    description = "Automate inventory, billing, and leads with Essential, Professional, and Enterprise ERP/CRM builds from ₹15,000 one-time.";
  }

  return buildPageMetadata({
    title,
    description,
    path: `/plans/${categoryId}`,
    keywords: [
      `${category.name} pricing`,
      `${category.name} packages`,
      "V2 Labs Global pricing plans",
      `${categoryId} plans`,
      "affordable website development",
      "website design mumbai",
      "web engineering agency",
    ],
  });
}

export default async function PlansCategoryPage({ params }: PlansCategoryPageProps) {
  const { category: categoryId } = await params;
  const category = pricingCategories.find((item) => item.id === categoryId);

  if (!category) {
    notFound();
  }

  return <PlansClient activeTab={categoryId} />;
}
