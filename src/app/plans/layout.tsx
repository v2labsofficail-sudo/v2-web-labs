import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "One-Time Pricing Plans: Web, Store & ERP",
  description:
    "Explore fixed one-time pricing for business websites (from ₹2,999), Shopify e-commerce stores, branding packages, and custom ERP/CRM.",
  path: "/plans",
  keywords: [
    "Website development pricing Bhayandar",
    "affordable website development cost",
    "pricing plans web design Mira Bhayandar",
    "E-commerce store setup cost",
    "custom ERP CRM pricing",
    "branding package pricing",
    "V2 Labs Global plans",
  ],
});

export default function PlansLayout({ children }: { children: ReactNode }) {
  return children;
}
