import type { Metadata } from "next";

export const siteConfig = {
  name: "V2 Labs Global",
  shortName: "V2 Labs Global",
  url: "https://www.v2labsglobal.com",
  email: "contact@v2labsglobal.com", // TODO: Confirm official business email inbox
  telephone: "+91-7021827910", // TODO: Confirm official business phone number
  locale: "en_US",
  region: "IN-MH",
  city: "Mira Bhayandar",
  locality: "Mira Bhayandar", // TODO: Add exact street/office building address if publishing physical street address
  postalCode: "401105",
  latitude: "19.3142",
  longitude: "72.8631",
  defaultTitle: "V2 Labs Global | Web & Software Development Company",
  defaultDescription: "V2 Labs Global builds custom websites, e-commerce platforms, AI automation, ERP and CRM solutions for growing businesses in Mumbai and India.",
  defaultKeywords: [
    "V2 Labs Global",
    "V2 Labs",
    "Website development company in Mira Bhayandar",
    "Website development company in Bhayandar",
    "Web development company in Mira Bhayandar",
    "Website designing company in Mira Bhayandar",
    "Website designer in Bhayandar",
    "Web development services in Mira Bhayandar",
    "Software development company in Mira Bhayandar",
    "Digital marketing agency in Mira Bhayandar",
    "SEO company in Mira Bhayandar",
    "IT company in Bhayandar",
    "Bhayandar West web development",
    "Kashimira software company",
    "Golden Nest website design",
    "Indralok IT solutions",
    "Navghar digital marketing agency",
    "AI automation company in Mira Bhayandar",
    "AI agent development company",
    "Custom ERP CRM software Bhayandar",
    "Shopify website development Mira Bhayandar",
    "WordPress development in Bhayandar",
    "SaaS MVP development company",
    "Mobile app development company in Mira Bhayandar",
    "Website development services in Mumbai",
    "Best web development company in Mumbai",
    "Custom software development Mumbai",
    "Performance marketing and lead generation Bhayandar",
    "Branding and UI UX design agency Mira Bhayandar",
    "Generative Engine Optimization GEO",
    "Answer Engine Optimization AEO",
    "Next.js Development Agency",
    "React Development Company",
    "Business process automation",
  ],
  ogImage: "/logo-cover-v2labs.jpeg",
  socialLinks: [
    // TODO: Confirm all live social profile URLs for sameAs schema
    "https://www.linkedin.com/company/v2labsco/",
    "https://x.com/v2labsglobal",
    "https://www.instagram.com/v2.labsglobal",
    "https://github.com/v2labsglobal",
  ],
} as const;

export type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
};

export const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/work",
  "/blog",
  "/contact",
  "/careers",
  "/privacy",
  "/plans",
  "/plans/web-development",
  "/plans/branding",
  "/plans/ecommerce",
  "/plans/erp-crm",
  "/terms",
  "/services/web-development",
  "/services/web-development/custom-website",
  "/services/web-development/wordpress",
  "/services/web-development/shopify",
  "/services/web-development/ecommerce",
  "/services/website-development",
  "/services/wordpress-development",
  "/services/shopify-development",
  "/services/ecommerce-development",
  "/services/ai-automation",
  "/services/erp-development",
  "/services/crm-development",
  "/services/saas-development",
  "/services/custom-software-development",
  "/services/seo-services",
  "/services/web-platform",
  "/services/video-motion",
  "/services/erp-crm",
  "/services/ui-ux-brand",
  "/services/saas-product",
  "/services/digital-marketing",
  "/locations/bhayandar",
  "/locations/mira-bhayandar",
] as const;

export function absoluteUrl(path = "/") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${cleanPath}`;
}

export function buildOgImageUrl(title: string, description: string) {
  const params = new URLSearchParams({
    title,
    description,
  });

  return absoluteUrl(`/og?${params.toString()}`);
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  noIndex = false,
}: PageMetadataInput): Metadata {
  const fullTitle = title.includes(siteConfig.name)
    ? title
    : title.length + 3 + siteConfig.name.length <= 59
      ? `${title} | ${siteConfig.name}`
      : title;
  const url = absoluteUrl(path);
  const ogImage = buildOgImageUrl(title, description);

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    applicationName: siteConfig.name,
    category: "Technology",
    creator: siteConfig.name,
    publisher: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${fullTitle} open graph image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: "@v2labsglobal",
      site: "@v2labsglobal",
      images: [ogImage],
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    other: {
      "geo.region": siteConfig.region,
      "geo.placename": `${siteConfig.city}, Maharashtra, India`,
      "geo.position": `${siteConfig.latitude};${siteConfig.longitude}`,
      ICBM: `${siteConfig.latitude}, ${siteConfig.longitude}`,
    },
  };
}

export const structuredData = {
  organization: {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: siteConfig.socialLinks,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo-cover-v2labs.jpeg"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/logo-cover-v2labs.jpeg"),
    description: siteConfig.defaultDescription,
    slogan: "Build. Innovate. Scale.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.telephone,
        contactType: "sales",
        email: siteConfig.email,
        areaServed: ["IN", "US", "GB", "AE"],
        availableLanguage: ["English", "Hindi", "Marathi", "Gujarati"],
      },
    ],
    areaServed: "Worldwide",
    knowsAbout: [
      "Web Development",
      "Shopify & E-commerce Development",
      "Custom ERP & CRM Software",
      "AI Automation & AI Agents",
      "Branding & UI/UX Design",
      "Technical SEO & Digital Marketing",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.locality,
      addressLocality: siteConfig.city,
      addressRegion: "Maharashtra",
      postalCode: siteConfig.postalCode,
      addressCountry: "IN",
    },
  },
  professionalService: {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#professional-service`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.telephone,
    description:
      "V2 Labs Global is a software and digital agency in Mira Bhayandar, Mumbai, building custom websites, Shopify stores, ERP/CRM systems, branding, and AI automation.",
    image: absoluteUrl("/logo-cover-v2labs.jpeg"),
    logo: absoluteUrl("/logo-cover-v2labs.jpeg"),
    areaServed: ["Mira Bhayandar", "Mumbai", "Thane", "Maharashtra", "India", "Worldwide"],
    priceRange: "₹₹",
    serviceType: [
      "Web Development",
      "Shopify & E-Commerce Development",
      "Custom ERP & CRM Development",
      "AI Automation",
      "Branding & UI/UX Design",
      "Technical SEO & Digital Marketing",
    ],
    sameAs: siteConfig.socialLinks,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.locality,
      addressLocality: siteConfig.city,
      addressRegion: "Maharashtra",
      postalCode: siteConfig.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.latitude,
      longitude: siteConfig.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    parentOrganization: {
      "@id": `${siteConfig.url}/#organization`,
    },
  },
  website: {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "en",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  },
};

export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  areaServed = ["Mumbai", "Mira Bhayandar", "Maharashtra", "India"],
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType,
    url,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed,
  };
}

export function buildBreadcrumbJsonLd(segments: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": segments.map((seg, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": seg.name,
      "item": absoluteUrl(seg.path),
    })),
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };
}
