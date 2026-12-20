import type { Metadata } from "next";
import ContactView from "@/components/ContactView";
import { resolvePlanPreset } from "@/lib/plan-presets";
import { buildPageMetadata } from "@/lib/seo";

type ContactPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: ContactPageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasQueryParams = Object.keys(params).length > 0;

  return buildPageMetadata({
    title: "Contact Us | Start Your Project",
    description:
      "Contact V2 Labs Global in Mumbai to start a custom website, Shopify store, ERP/CRM, branding, or AI automation project.",
    path: "/contact",
    noIndex: hasQueryParams,
  });
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialPlan = resolvePlanPreset(params.plan);

  return <ContactView initialPlan={initialPlan} />;
}
