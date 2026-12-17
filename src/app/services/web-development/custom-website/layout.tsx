import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Custom Website Development | Web Development",
  description:
    "High-speed custom Next.js, React, and TypeScript website development in Mira Bhayandar & Mumbai.",
  path: "/services/web-development/custom-website",
});

export default function NestedCustomWebsiteLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "Custom Website Development", path: "/services/web-development/custom-website" },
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
