import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Web Development Services | WordPress, Shopify & Custom Websites",
  description:
    "V2 Labs Global builds custom Next.js websites, bespoke WordPress sites, Shopify stores, and scalable e-commerce platforms in Mira Bhayandar & Mumbai.",
  path: "/services/web-development",
  keywords: [
    "Web Development Company",
    "WordPress Development",
    "Shopify Development",
    "E-Commerce Development",
    "Custom Website Development",
  ],
});

export default function WebDevelopmentLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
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
