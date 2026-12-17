import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "WordPress Development Services | Web Development",
  description:
    "Custom WordPress development services in Mira Bhayandar & Mumbai. Bespoke themes, WooCommerce stores, headless WordPress, and speed optimization.",
  path: "/services/web-development/wordpress",
});

export default function NestedWordPressLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "WordPress Development", path: "/services/web-development/wordpress" },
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
