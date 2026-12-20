import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Web Development Services in Mumbai",
  description:
    "V2 Labs Global builds fast Next.js websites, custom WordPress sites, Shopify stores, and scalable e-commerce portals in Mumbai.",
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

  const serviceJson = buildServiceJsonLd({
    name: "Web Development Services",
    description:
      "Full-stack Next.js web applications, business websites, WordPress portals, Shopify storefronts, and e-commerce platforms engineered for speed and SEO.",
    path: "/services/web-development",
    serviceType: "Web Development",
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
