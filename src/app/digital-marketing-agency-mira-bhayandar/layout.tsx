import type { ReactNode } from "react";
import {
  buildPageMetadata,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  siteConfig,
  absoluteUrl,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Digital Marketing Agency in Mira Road & Bhayandar",
  description:
    "Digital marketing & web agency in Mira Road & Bhayandar: Local SEO, Google Maps, Google & Meta Ads, social media, and websites. Plans from ₹2,999 one-time.",
  path: "/digital-marketing-agency-mira-bhayandar",
  keywords: [
    "digital marketing agency in mira road",
    "digital marketing agency in mira bhayandar",
    "digital marketing agency in mira road and bhayandar",
    "best digital marketing agency in mira bhayandar",
    "digital marketing company in mira bhayandar",
    "digital marketing agency in bhayandar",
    "SEO agency in mira bhayandar",
    "SEO company in mira road",
    "Google Maps ranking mira bhayandar",
    "social media marketing agency mira bhayandar",
    "Meta Ads agency mira road",
    "Google Ads agency mira bhayandar",
    "website development company in mira bhayandar",
  ],
});

const MIRA_ROAD_BHAYANDAR_FAQS = [
  {
    question: "Which is the best digital marketing agency in Mira Road and Bhayandar?",
    answer:
      "V2 Labs Global is a Mira Bhayandar-based digital marketing, SEO, and web engineering agency serving businesses across Mira Road, Bhayandar East & West, Kashimira, and Mumbai. We combine Local SEO, Google Maps optimization, Google & Meta Ads, social media creatives, and custom Next.js or WordPress websites.",
  },
  {
    question: "What digital marketing services do you provide in Mira Road & Bhayandar?",
    answer:
      "We offer Local SEO and Google Business Profile (Google Maps) optimization, technical SEO, Google Ads and Meta (Instagram & Facebook) lead generation, social media marketing & promo reels, custom website and Shopify store development, and WhatsApp/CRM lead automation.",
  },
  {
    question: "How much do website and digital marketing plans cost at V2 Labs Global?",
    answer:
      "Our transparent one-time packages start at ₹2,999 for a Starter Website, ₹4,999 for an E-Commerce Starter Store, ₹7,999 for an SEO-ready Business Website, ₹9,999 for a Branding & Social Media Launch Package, and ₹15,000 for Essential ERP/CRM automation. Ongoing SEO and ad retainers are scoped transparently to your growth goals.",
  },
  {
    question: "How do you help local businesses rank on Google Search and Google Maps in Mira Bhayandar?",
    answer:
      "We optimize your Google Business Profile categories, local keywords, and Name-Address-Phone (NAP) consistency, implement LocalBusiness and FAQ JSON-LD schema, improve Core Web Vitals page speed, and build location-targeted landing pages for Mira Road, Bhayandar, and nearby Mumbai suburbs.",
  },
  {
    question: "Can we meet your team locally in Mira Bhayandar before starting?",
    answer:
      "Yes. Our primary office is in Mira Bhayandar (Maharashtra 401105). You can connect with our engineering and growth team directly via phone (+91 70218 27910), WhatsApp, Google Meet, or schedule a local consultation.",
  },
];

export default function DigitalMarketingMiraBhayandarLayout({
  children,
}: {
  children: ReactNode;
}) {
  const breadcrumbJson = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    {
      name: "Digital Marketing Agency in Mira Road & Bhayandar",
      path: "/digital-marketing-agency-mira-bhayandar",
    },
  ]);

  const serviceJson = buildServiceJsonLd({
    name: "Digital Marketing, Local SEO & Web Agency in Mira Road & Bhayandar",
    description:
      "Local SEO, Google Maps optimization, Google & Meta Ads, social media creatives, and high-speed website development for businesses in Mira Road and Bhayandar.",
    path: "/digital-marketing-agency-mira-bhayandar",
    serviceType: "Digital Marketing & Web Development Agency",
  });

  const faqJson = buildFaqJsonLd(MIRA_ROAD_BHAYANDAR_FAQS);

  const localBusinessJson = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/digital-marketing-agency-mira-bhayandar/#local-business`,
    name: "V2 Labs Global — Digital Marketing & Web Agency in Mira Road & Bhayandar",
    url: absoluteUrl("/digital-marketing-agency-mira-bhayandar"),
    telephone: siteConfig.telephone,
    email: siteConfig.email,
    image: absoluteUrl("/logo-cover-v2labs.jpeg"),
    priceRange: "₹2,999 - ₹35,000+",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mira Bhayandar",
      addressLocality: "Mira Bhayandar",
      addressRegion: "Maharashtra",
      postalCode: "401105",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.latitude,
      longitude: siteConfig.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Mira Bhayandar" },
      { "@type": "Place", name: "Mira Road" },
      { "@type": "Place", name: "Bhayandar East" },
      { "@type": "Place", name: "Bhayandar West" },
      { "@type": "Place", name: "Kashimira" },
      { "@type": "City", name: "Mumbai" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJson).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJson).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJson).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJson).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
