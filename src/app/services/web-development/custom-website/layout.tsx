import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Custom Website Development Mumbai",
  description:
    "Fast custom Next.js, React, and TypeScript website development in Mira Bhayandar & Mumbai with clean SEO architecture.",
  path: "/services/website-development",
});

export default function NestedCustomWebsiteLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "Custom Website Development", path: "/services/website-development" },
  ]);

  const serviceJson = buildServiceJsonLd({
    name: "Custom Website Development",
    description:
      "Fast Next.js, React, and TypeScript business websites with technical SEO and full code ownership.",
    path: "/services/website-development",
    serviceType: "Website Development",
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
