export type SubServiceLink = {
  name: string;
  href: string;
  desc: string;
};

export type ServiceItem = {
  slug: string;
  href: string;
  navLabel: string;
  title: string;
  summary: string;
  blogCategory: string;
  image: string;
  tags: string[];
  subServices?: SubServiceLink[];
};

export const serviceItems: ServiceItem[] = [
  {
    slug: "web-platform",
    href: "/services/web-development",
    navLabel: "Web Development",
    title: "Web Development Services",
    summary:
      "High-performance custom websites, WordPress, Shopify stores, and scalable e-commerce platforms.",
    blogCategory: "web-development",
    image: "/images/services/web-platform.jpg",
    tags: ["Next.js & React", "WordPress", "Shopify Stores", "E-Commerce"],
    subServices: [
      {
        name: "Custom Websites",
        href: "/services/web-development/custom-website",
        desc: "Next.js & React speed builds",
      },
      {
        name: "WordPress",
        href: "/services/web-development/wordpress",
        desc: "Custom themes, plugins & WooCommerce",
      },
      {
        name: "Shopify",
        href: "/services/web-development/shopify",
        desc: "D2C storefronts & checkout tuning",
      },
      {
        name: "E-Commerce",
        href: "/services/web-development/ecommerce",
        desc: "B2B/D2C portals & ERP inventory sync",
      },
    ],
  },
  {
    slug: "ai-automation",
    href: "/services/ai-automation",
    navLabel: "AI Solutions",
    title: "AI Solutions Services",
    summary:
      "LLM-powered systems, automation workflows, AI agents, copilots, and operational intelligence.",
    blogCategory: "ai-automation",
    image: "/images/services/ai-automation.jpg",
    tags: ["LLMs & AI Agents", "Workflow Automation", "Semantic Search", "RAG Systems"],
  },
  {
    slug: "ui-ux-brand",
    href: "/services/ui-ux-brand",
    navLabel: "Branding",
    title: "Branding and UI UX Services",
    summary:
      "Brand systems, product design, visual identity, and conversion-led user experience design.",
    blogCategory: "branding",
    image: "/ui_ux_tools_showcase.png",
    tags: ["Visual Identity", "UI Design System", "Conversion UX", "Interactive Prototyping"],
  },
  {
    slug: "erp-crm",
    href: "/services/erp-crm",
    navLabel: "ERP CRM",
    title: "ERP CRM Services",
    summary:
      "Custom ERP, CRM, workflow automation, business dashboards, and connected internal tools.",
    blogCategory: "erp-crm",
    image: "/images/services/erp-crm.jpg",
    tags: ["Custom CRM/ERP", "HubSpot Integrations", "Database Architecture", "Admin Portals"],
  },
  {
    slug: "saas-product",
    href: "/services/saas-product",
    navLabel: "SaaS Product",
    title: "SaaS Product Development",
    summary:
      "MVPs, SaaS platforms, multi-tenant systems, analytics products, and subscription software.",
    blogCategory: "web-development",
    image: "/images/services/saas-product.jpg",
    tags: ["MVP Development", "Multi-Tenant SaaS", "Stripe & Subscriptions", "Analytics Dashboards"],
  },
  {
    slug: "video-motion",
    href: "/services/video-motion",
    navLabel: "Video and Motion",
    title: "Video and Motion Design Services",
    summary:
      "Cinematic post-production, motion assets, branded reels, and campaign-ready video content.",
    blogCategory: "digital-marketing",
    image: "/images/services/video-motion.jpg",
    tags: ["Post-Production", "Motion Graphics", "Branded Reels", "Campaign Creatives"],
  },
  {
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    navLabel: "Digital Marketing",
    title: "Digital Marketing Services",
    summary:
      "SEO, content strategy, landing-page optimization, performance campaigns, and demand generation.",
    blogCategory: "digital-marketing",
    image: "/images/services/digital-marketing.jpg",
    tags: ["SEO & Rank Growth", "B2B Lead Generation", "Ad Campaigns", "Content Growth Engine"],
  },
];

export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
  introParagraphs?: string[];
  relatedServiceHref: string;
};

export const blogCategories: BlogCategory[] = [
  {
    slug: "ai-automation",
    name: "AI Automation",
    description:
      "Guides on AI agents, LLM workflows, automation systems, and practical operations use cases.",
    introParagraphs: [
      "Practical AI automation helps growing businesses replace manual copy-paste tasks, slow lead follow-ups, and fragmented data entry with reliable software workflows. In this category, our engineers break down real-world implementations across WhatsApp Business lead qualification, invoice and document parsing, Retrieval-Augmented Generation (RAG) knowledge bases, and CRM/ERP synchronization.",
      "Every guide focuses on measurable business ROI rather than hype: how to pick between deterministic automation webhooks and LLM agents, protect sensitive customer records inside private API endpoints, estimate one-time implementation scope, and integrate AI safely into Next.js, Node.js, PostgreSQL, and HubSpot or Tally workflows. Explore our step-by-step playbooks below or review our AI automation engineering service to scope a workflow for your team.",
    ],
    relatedServiceHref: "/services/ai-automation",
  },
  {
    slug: "web-development",
    name: "Web Development",
    description:
      "Technical posts on Next.js, platform architecture, performance engineering, and conversion-focused builds.",
    introParagraphs: [
      "Modern web development balances sub-second Core Web Vitals, clean technical SEO, and maintainable full-stack architecture. Here we publish engineering comparisons across Next.js App Router, React, WordPress, Shopify, and headless commerce—helping founders choose the right stack before committing budget.",
    ],
    relatedServiceHref: "/services/web-platform",
  },
  {
    slug: "branding",
    name: "Branding",
    description:
      "Articles about identity systems, UX foundations, design systems, and product storytelling.",
    introParagraphs: [
      "Strong digital products pair clear positioning with cohesive UI/UX design systems. Explore practical guides on visual identity, conversion-focused landing layouts, and design-to-code handoffs for startups and D2C brands.",
    ],
    relatedServiceHref: "/services/ui-ux-brand",
  },
  {
    slug: "erp-crm",
    name: "ERP CRM",
    description:
      "Content focused on internal software, operations visibility, connected data, and business automation.",
    introParagraphs: [
      "Growing manufacturers, wholesalers, and service businesses eventually hit the limits of spreadsheets and per-seat SaaS subscriptions. These articles break down custom ERP and CRM architecture, Tally/GST compliance automation, and 3-year total cost of ownership comparisons.",
    ],
    relatedServiceHref: "/services/erp-crm",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    description:
      "Posts on SEO, conversion paths, content strategy, campaign landing pages, and growth loops.",
    introParagraphs: [
      "Search visibility and paid acquisition work best when technical SEO, structured schema, and conversion tracking are aligned. Read our field notes on organic ranking architecture, Generative Engine Optimization (GEO), and measurable lead-generation funnels.",
    ],
    relatedServiceHref: "/services/digital-marketing",
  },
];

export const blogStructureNotes = [
  "/blog/[slug]",
  "/blog/category/[category]",
  "/blog/tag/[tag]",
] as const;

export type PricingScopeRow = {
  label: string;
  cost: string;
};

export type PricingTier = {
  slug: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  bestFor?: string;
  includedHeading?: string;
  scopeRows?: PricingScopeRow[];
  badges?: string[];
  features: string[];
  popular?: boolean;
  ctaText: string;
  contactSubject: string;
};

export type PricingCategory = {
  id: string;
  name: string;
  description: string;
  plans: PricingTier[];
};

export const pricingCategories: PricingCategory[] = [
  {
    id: "web-development",
    name: "Website Development",
    description: "One-time custom website builds that load sub-second, build trust, and convert leads.",
    plans: [
      {
        slug: "web-starter",
        name: "Starter Website",
        price: "₹2,999",
        period: "one-time",
        description: "Launch fast, clean, and mobile-ready.",
        bestFor: "Local businesses & landing pages needing quick online presence.",
        includedHeading: "What's Included",
        scopeRows: [
          { label: "Single / Landing Page", cost: "₹2,999 one-time" },
          { label: "Up to 3-Page Site", cost: "₹4,999 one-time" },
          { label: "WordPress Starter Setup", cost: "₹5,999 one-time" },
          { label: "Speed & SSL Setup", cost: "Included" },
        ],
        badges: ["7-Day Delivery", "One-Time Cost"],
        features: [
          "Up to 3 Responsive Pages",
          "Clean Modern UI Layout",
          "Mobile-First Optimization",
          "WhatsApp Quick Chat Button",
          "Contact Form + Lead Alerts",
          "SSL Certificate Setup",
          "15 Days Launch Support",
        ],
        ctaText: "Choose Starter",
        contactSubject: "Inquiry: Web Dev Starter Plan (₹2,999 One-Time)",
      },
      {
        slug: "web-business",
        name: "Business Plan",
        price: "₹7,999",
        period: "one-time",
        description: "High-converting build AND growth ready.",
        bestFor: "Growing businesses wanting SEO speed, WordPress CMS, or lead capture.",
        popular: true,
        includedHeading: "Everything in Starter, plus",
        scopeRows: [
          { label: "Business Site (Up to 7 Pages)", cost: "₹7,999 one-time" },
          { label: "Custom WordPress CMS", cost: "₹9,999 one-time" },
          { label: "Shopify Basic Store", cost: "₹11,999 one-time" },
          { label: "Next.js Fast Build", cost: "₹12,999 one-time" },
        ],
        badges: ["30-Day Support", "Full Source Code"],
        features: [
          "Up to 7 Custom Pages",
          "Premium UI Design",
          "SEO Ready Architecture",
          "Google Analytics Integration",
          "Speed Optimized Build",
          "WhatsApp Chat Sync",
          "SSL Certificate Integration",
          "30 Days Priority Support",
        ],
        ctaText: "Choose Business",
        contactSubject: "Inquiry: Web Dev Business Plan (₹7,999 One-Time)",
      },
      {
        slug: "web-premium",
        name: "Premium Plan",
        price: "₹14,999",
        period: "one-time",
        description: "Custom web engineering at scale.",
        bestFor: "Brands needing custom Next.js portals, dynamic CMS, and top SEO velocity.",
        includedHeading: "Everything in Business, plus",
        scopeRows: [
          { label: "Dynamic Site (Up to 10 Pages)", cost: "₹14,999 one-time" },
          { label: "Custom WordPress + Plugins", cost: "₹17,999 one-time" },
          { label: "Custom Shopify 2.0 Store", cost: "₹19,999 one-time" },
          { label: "Headless Next.js + API", cost: "₹24,999 one-time" },
        ],
        badges: ["3-Mo Support", "Custom Code"],
        features: [
          "Up to 10 Custom Pages",
          "Fully Custom UI/UX System",
          "Blog & CMS Integration",
          "Dynamic Interactive Sections",
          "Advanced SEO & Schema Setup",
          "Search Console & Speed Audit",
          "Performance Optimization",
          "3 Months Priority Support",
        ],
        ctaText: "Choose Premium",
        contactSubject: "Inquiry: Web Dev Premium Plan (₹14,999 One-Time)",
      },
    ],
  },
  {
    id: "branding",
    name: "Branding Package",
    description: "Complete one-time brand identity, creatives, and launch kit for ambitious startups.",
    plans: [
      {
        slug: "branding-starter",
        name: "Starter Plan",
        price: "₹9,999",
        period: "one-time",
        description: "Launch your brand the right way.",
        bestFor: "Early startups needing a sharp visual identity & launch assets.",
        includedHeading: "What's Included",
        scopeRows: [
          { label: "Logo & Brand Concept", cost: "₹4,999 one-time" },
          { label: "Social Launch Pack (5 Posts)", cost: "₹2,999 one-time" },
          { label: "1 Promo Video (30 sec)", cost: "₹3,999 one-time" },
          { label: "Complete Starter Bundle", cost: "₹9,999 one-time" },
        ],
        badges: ["3 Revisions", "One-Time Cost"],
        features: [
          "Professional Logo Design",
          "Tagline & Brand Concept",
          "Color Palette & Typography",
          "Business Card Design",
          "5 Social Media Post Designs",
          "2 Banner / Cover Designs",
          "Brand Guidelines (Basic)",
          "1 Promo Video (Up to 30 sec)",
          "3 Rounds of Revisions",
        ],
        ctaText: "Choose Starter",
        contactSubject: "Inquiry: Branding Starter Plan (₹9,999 One-Time)",
      },
      {
        slug: "branding-growth",
        name: "Growth Plan",
        price: "₹19,999",
        period: "one-time",
        description: "Build, brand AND launch online.",
        bestFor: "Growing startups needing full identity, website design, and launch reels.",
        popular: true,
        includedHeading: "Everything in Starter, plus",
        scopeRows: [
          { label: "Advanced Brand Identity", cost: "₹9,999 one-time" },
          { label: "5-Page Brand Website", cost: "₹4,999 one-time" },
          { label: "2 Promo Reels (45 sec)", cost: "₹5,999 one-time" },
          { label: "Complete Growth Bundle", cost: "₹19,999 one-time" },
        ],
        badges: ["5 Revisions", "Web + Brand"],
        features: [
          "Advanced Logo & Brand Identity",
          "Brand Guidelines (Advanced)",
          "10 Social Media Post Designs",
          "5 Story / Highlight Covers",
          "2 Promo Videos (Up to 45 sec)",
          "Website Design (Up to 5 Pages)",
          "Basic SEO + Social Profile Setup",
          "Content Calendar (15 Days)",
          "Priority Support & 5 Revisions",
        ],
        ctaText: "Choose Growth",
        contactSubject: "Inquiry: Branding Growth Plan (₹19,999 One-Time)",
      },
      {
        slug: "branding-premium",
        name: "Premium Plan",
        price: "₹29,999",
        period: "one-time",
        description: "Complete branding & launch suite.",
        bestFor: "Founders launching full D2C/B2B brands with web, store, and video creatives.",
        includedHeading: "Everything in Growth, plus",
        scopeRows: [
          { label: "Premium Identity + Strategy", cost: "₹14,999 one-time" },
          { label: "10-Page Site / E-Commerce", cost: "₹9,999 one-time" },
          { label: "3 Promo Videos (60 sec)", cost: "₹7,999 one-time" },
          { label: "All-In Premium Launch", cost: "₹29,999 one-time" },
        ],
        badges: ["Unlimited Revisions", "Full Launch"],
        features: [
          "Premium Logo & Brand Strategy",
          "All-Platform Social Launch Kit",
          "Reel Covers & Ad Creative Pack",
          "5 Banner / Web / Ad Designs",
          "3 Promo Videos (Up to 60 sec)",
          "Website Design (Up to 10 Pages)",
          "E-Commerce / Landing Page",
          "SEO Setup + Google Analytics",
          "Unlimited Design Revisions",
        ],
        ctaText: "Choose Premium",
        contactSubject: "Inquiry: Branding Premium Plan (₹29,999 One-Time)",
      },
    ],
  },
  {
    id: "ecommerce",
    name: "E-Commerce Development",
    description: "One-time conversion-focused Shopify, WooCommerce, and custom online storefronts.",
    plans: [
      {
        slug: "ecommerce-starter",
        name: "Starter Store",
        price: "₹4,999",
        period: "one-time",
        description: "Start selling online with zero friction.",
        bestFor: "New D2C brands & local retailers launching their first catalog.",
        includedHeading: "What's Included",
        scopeRows: [
          { label: "Shopify Starter Store", cost: "₹4,999 one-time" },
          { label: "WooCommerce Store Setup", cost: "₹4,999 one-time" },
          { label: "UPI / Razorpay Checkout", cost: "Included" },
          { label: "Up to 20 Product Listings", cost: "Included" },
        ],
        badges: ["Up to 20 Products", "One-Time Cost"],
        features: [
          "Up to 20 Products Setup",
          "Mobile Responsive Storefront",
          "Secure Payment Checkout",
          "Razorpay / UPI Integration",
          "WhatsApp Order Button",
          "Basic Product Categories",
          "On-Page Store SEO",
          "30 Days Launch Support",
        ],
        ctaText: "Choose Starter",
        contactSubject: "Inquiry: E-Commerce Starter Store (₹4,999 One-Time)",
      },
      {
        slug: "ecommerce-growth",
        name: "Growth Store",
        price: "₹9,999",
        period: "one-time",
        description: "Scale sales AND conversion rates.",
        bestFor: "Growing D2C brands migrating to Shopify 2.0 or custom WooCommerce.",
        popular: true,
        includedHeading: "Everything in Starter, plus",
        scopeRows: [
          { label: "Shopify 2.0 Store Build", cost: "₹9,999 one-time" },
          { label: "Custom WooCommerce", cost: "₹9,999 one-time" },
          { label: "Inventory & Coupon Engine", cost: "Included" },
          { label: "Speed & SEO Tuning", cost: "Included" },
        ],
        badges: ["Up to 105 Products", "60-Day Support"],
        features: [
          "Up to 105 Products Configured",
          "Premium Storefront UI/UX",
          "Shopping Cart, Wishlist & Coupons",
          "Order & Inventory Management",
          "Customer Account Login",
          "Shiprocket / Shipping Sync",
          "Speed Optimization Setup",
          "60 Days Priority Support",
        ],
        ctaText: "Choose Growth",
        contactSubject: "Inquiry: E-Commerce Growth Store (₹9,999 One-Time)",
      },
      {
        slug: "ecommerce-enterprise",
        name: "Enterprise Store",
        price: "₹19,999",
        period: "one-time",
        description: "High-volume D2C & B2B commerce.",
        bestFor: "Multi-category stores needing unlimited SKUs, GST invoices, and ERP sync.",
        includedHeading: "Everything in Growth, plus",
        scopeRows: [
          { label: "Unlimited Catalog Store", cost: "₹19,999 one-time" },
          { label: "Headless Next.js Store", cost: "₹29,999 one-time" },
          { label: "Multi-Vendor / B2B Tiers", cost: "₹24,999 one-time" },
          { label: "Auto GST Invoice & ERP", cost: "Included" },
        ],
        badges: ["Unlimited Products", "3-Mo Support"],
        features: [
          "Unlimited Product Listings",
          "Custom UI/UX Store Architecture",
          "Advanced Filters & Live Search",
          "Inventory Automation Flow",
          "Live Order Tracking Portal",
          "Automatic GST Invoice PDFs",
          "Advanced SEO + GA4 Tracking",
          "3 Months Priority Support",
        ],
        ctaText: "Choose Enterprise",
        contactSubject: "Inquiry: E-Commerce Enterprise Store (₹19,999 One-Time)",
      },
    ],
  },
  {
    id: "erp-crm",
    name: "ERP & CRM Solutions",
    description: "One-time custom ERP, CRM, billing, and operations software built around your workflow.",
    plans: [
      {
        slug: "erp-essential",
        name: "Essential ERP",
        price: "₹15,000",
        period: "one-time",
        description: "Streamline leads, staff, and billing.",
        bestFor: "Small teams replacing messy spreadsheets with one clean dashboard.",
        includedHeading: "What's Included",
        scopeRows: [
          { label: "Custom CRM & Lead Desk", cost: "₹15,000 one-time" },
          { label: "Invoice & Expense Panel", cost: "Included" },
          { label: "Staff & Attendance Portal", cost: "Included" },
          { label: "30 Days Support", cost: "Included" },
        ],
        badges: ["30-Day Support", "One-Time Build"],
        features: [
          "Customer & Lead Pipeline",
          "Employee Management Portal",
          "Attendance Tracking System",
          "Invoice & Billing Engine",
          "Expense Tracking Panel",
          "Role-Based Login Access",
          "Summary Dashboard Reports",
          "30 Days Launch Support",
        ],
        ctaText: "Choose Essential",
        contactSubject: "Inquiry: Essential ERP Plan (₹15,000 One-Time)",
      },
      {
        slug: "erp-professional",
        name: "Professional ERP",
        price: "₹35,000",
        period: "one-time",
        description: "Automate sales, stock, and HR.",
        bestFor: "Growing distributors, manufacturers, and service companies scaling teams.",
        popular: true,
        includedHeading: "Everything in Essential, plus",
        scopeRows: [
          { label: "Full ERP + CRM Suite", cost: "₹35,000 one-time" },
          { label: "Inventory & Vendor Ops", cost: "Included" },
          { label: "HR, Payroll & Quotations", cost: "Included" },
          { label: "REST API & Email Alerts", cost: "Included" },
        ],
        badges: ["60-Day Support", "API Ready"],
        features: [
          "Full CRM + Sales Pipeline",
          "Inventory & Purchase Module",
          "Vendor & Supplier Dashboard",
          "HR & Payroll Integration",
          "Task & Quotation System",
          "Advanced Analytics & Exports",
          "Automated Email Notifications",
          "60 Days Priority Support",
        ],
        ctaText: "Choose Professional",
        contactSubject: "Inquiry: Professional ERP Plan (₹35,000 One-Time)",
      },
      {
        slug: "erp-enterprise",
        name: "Enterprise ERP",
        price: "Custom",
        period: "one-time",
        description: "Multi-branch enterprise software.",
        bestFor: "Multi-location enterprises needing production, asset telemetry, and custom SLAs.",
        includedHeading: "Everything in Professional, plus",
        scopeRows: [
          { label: "Multi-Branch ERP Core", cost: "Custom quote" },
          { label: "Production & Asset Suite", cost: "Custom quote" },
          { label: "Workflow & WhatsApp Sync", cost: "Custom quote" },
          { label: "3 Months Priority SLA", cost: "Included" },
        ],
        badges: ["Multi-Branch", "3-Mo SLA"],
        features: [
          "Multi-Branch System Control",
          "Granular Role Permissions",
          "Production Management Suite",
          "Asset & Dispatch Telemetry",
          "Customer Support Helpdesk",
          "Custom Workflow Automation",
          "Third-Party ERP/API Sync",
          "3 Months Priority Support",
        ],
        ctaText: "Choose Enterprise",
        contactSubject: "Inquiry: Enterprise ERP Plan (Custom One-Time)",
      },
    ],
  },
];
