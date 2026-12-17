import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Shopify Development Services | Web Development",
  description:
    "Custom Shopify website development in Mira Bhayandar & Mumbai. Liquid 2.0 customization, apps, ERP sync, and checkout conversion optimization.",
  path: "/services/web-development/shopify",
});

export default function NestedShopifyLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "Shopify Development", path: "/services/web-development/shopify" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />
      {children}
    </>
  );
}
