import type { ReactNode } from "react";
import { buildPageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Shopify Website Development Services",
  description:
    "Custom Shopify development in Mira Bhayandar & Mumbai: Liquid themes, custom apps, ERP inventory sync, and high-converting checkouts.",
  path: "/services/web-development/shopify",
  keywords: [
    "Shopify Development Services",
    "Shopify website development Mira Bhayandar",
    "Custom Shopify theme development",
    "Shopify Plus agency Mumbai",
    "Shopify app development",
    "Shopify store redesign",
  ],
});

const faqs = [
  {
    question: "Can you build custom Shopify Liquid sections that match our exact design?",
    answer: "Yes, we code bespoke Shopify 2.0 Liquid sections and blocks that integrate directly into the Shopify visual theme editor, allowing you to reorder, customize, and add banners easily without touching code."
  },
  {
    question: "Do you integrate Indian payment gateways with Shopify?",
    answer: "Yes, we integrate and configure Razorpay, Cashfree, PayU, PhonePe, Paytm, and COD with automated OTP verification to prevent fake orders and lower RTO rates."
  },
  {
    question: "Can you sync Shopify inventory with our offline warehouse or custom ERP?",
    answer: "Absolutely. We engineer custom Shopify apps and webhooks that automatically synchronize product stock, order status, customer data, and GST invoices between Shopify and your ERP/CRM systems."
  },
  {
    question: "How do you improve Shopify page speed scores?",
    answer: "We audit and eliminate unused third-party JavaScript apps, optimize images with next-gen formats, implement lazy loading, and inline critical CSS to achieve top mobile page speed scores."
  },
  {
    question: "How long does it take to launch a Shopify store?",
    answer: "A Starter or Growth Shopify store typically launches in 1 to 2 weeks once product data and brand assets are ready. Custom Liquid 2.0 builds and ERP integrations take 3 to 5 weeks."
  },
  {
    question: "Can you migrate our WooCommerce or custom store to Shopify without losing SEO?",
    answer: "Yes. We migrate products, collections, customer records, and URL redirects (301 maps) alongside canonical tags and Product schema so your organic rankings stay intact."
  }
];

export default function ShopifyDevelopmentLayout({ children }: { children: ReactNode }) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Shopify Development", path: "/services/web-development/shopify" },
  ]);

  const serviceJson = buildServiceJsonLd({
    name: "Shopify Development Services",
    description:
      "Shopify 2.0 Liquid theme engineering, Razorpay & Cashfree gateway setup, custom app integrations, and ERP inventory sync.",
    path: "/services/web-development/shopify",
    serviceType: "Shopify E-Commerce Development",
  });

  const faqJson = buildFaqJsonLd(faqs);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
