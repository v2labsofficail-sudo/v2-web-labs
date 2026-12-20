import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "WordPress Development Mumbai",
  description:
    "Custom WordPress development in Mira Bhayandar & Mumbai: bespoke themes, WooCommerce stores, headless builds, and speed tuning.",
  path: "/services/web-development/wordpress",
});

export default function NestedWordPressLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "WordPress Development", path: "/services/web-development/wordpress" },
  ]);

  const serviceJson = buildServiceJsonLd({
    name: "WordPress Development Services",
    description:
      "Lightweight bespoke WordPress themes, WooCommerce stores, plugin engineering, and Core Web Vitals optimization.",
    path: "/services/web-development/wordpress",
    serviceType: "WordPress Development",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
