import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "E-Commerce Development Services | Web Development",
  description:
    "Custom B2B & D2C e-commerce development company in Mumbai. Headless Next.js storefronts, secure checkouts, and ERP inventory sync.",
  path: "/services/web-development/ecommerce",
});

export default function NestedEcommerceLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "E-Commerce Development", path: "/services/web-development/ecommerce" },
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
