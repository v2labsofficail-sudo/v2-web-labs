import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "E-Commerce Store Development Mumbai",
  description:
    "Custom B2B & D2C e-commerce development in Mumbai: headless Next.js storefronts, Razorpay checkouts, and ERP inventory sync.",
  path: "/services/web-development/ecommerce",
});

export default function NestedEcommerceLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Web Development", path: "/services/web-development" },
    { name: "E-Commerce Development", path: "/services/web-development/ecommerce" },
  ]);

  const serviceJson = buildServiceJsonLd({
    name: "E-Commerce Store Development",
    description:
      "B2B & D2C headless Next.js storefronts, Razorpay & UPI payment flows, Shiprocket logistics, and ERP stock sync.",
    path: "/services/web-development/ecommerce",
    serviceType: "E-Commerce Development",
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
