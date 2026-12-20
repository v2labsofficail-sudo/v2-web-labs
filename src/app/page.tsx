import React from "react";
import { buildFaqJsonLd, siteConfig } from "@/lib/seo";
import HomeView from "@/components/HomeView";

const HOME_FAQS = [
  {
    question: "Which web development company serves Mira Bhayandar and Mumbai?",
    answer:
      "V2 Labs Global is headquartered in Mira Bhayandar, Maharashtra, serving businesses across Mumbai, Thane, and India. We build custom Next.js websites, WordPress platforms, and scalable web applications with clean technical SEO.",
  },
  {
    question: "What is the typical cost and timeline for custom ERP or CRM development?",
    answer:
      "Custom CRM and core ERP modules typically take 4 to 10 weeks depending on workflows, integrations, and user roles. We use transparent milestone-based pricing with zero recurring per-seat license fees.",
  },
  {
    question: "How can AI automation help small businesses save time?",
    answer:
      "AI automation handles repetitive tasks like 24/7 WhatsApp and web lead qualification, CRM data entry, appointment scheduling, and invoice summaries—helping small teams respond faster without expanding headcount.",
  },
  {
    question: "How do I choose between Shopify, WordPress, and custom e-commerce?",
    answer:
      "Shopify is ideal for fast D2C launches, WooCommerce on WordPress fits content-heavy catalogs, and a custom Next.js storefront is best for B2B wholesale pricing, custom checkouts, and ERP inventory sync.",
  },
  {
    question: "What support and maintenance do you provide after website or software launch?",
    answer:
      "Every launch includes handover documentation, 100% source code ownership, and optional monthly support plans covering security patches, uptime monitoring, Core Web Vitals checks, and feature updates.",
  },
  {
    question: "How does V2 Labs Global price websites, e-commerce stores, and custom software?",
    answer:
      "We work on fixed one-time project pricing agreed in writing before development begins—starting from ₹2,999 for Starter Websites, ₹4,999 for E-Commerce Starter Stores, ₹9,999 for Branding Starter packages, and ₹15,000 for Essential ERP.",
  },
];

export default function Home() {
  const faqJson = buildFaqJsonLd(HOME_FAQS);
  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: `${siteConfig.url}/`,
        name: siteConfig.defaultTitle,
        description: siteConfig.defaultDescription,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#professional-service` },
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-web`,
        name: "Custom Website Development",
        serviceType: "Web Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/website-development`,
        areaServed: "Mumbai, India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-ecommerce`,
        name: "E-Commerce Website Development",
        serviceType: "E-Commerce Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/web-development/ecommerce`,
        areaServed: "Mumbai, India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-ai`,
        name: "AI Automation Services",
        serviceType: "AI Automation",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/ai-automation`,
        areaServed: "India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-erp`,
        name: "ERP Software Development",
        serviceType: "ERP Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/erp-development`,
        areaServed: "India",
      },
      {
        "@type": "Service",
        "@id": `${siteConfig.url}/#service-crm`,
        name: "CRM Development Services",
        serviceType: "CRM Development",
        provider: { "@id": `${siteConfig.url}/#professional-service` },
        url: `${siteConfig.url}/services/crm-development`,
        areaServed: "India",
      },
      faqJson,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomeView faqs={HOME_FAQS} />
    </>
  );
}
