export type PlanPreset = {
  id: string;
  category: string;
  name: string;
  price: string;
  subject: string;
  message: string;
  defaultService: string;
};

export const PLAN_PRESETS: Record<string, PlanPreset> = {
  "web-starter": {
    id: "web-starter",
    category: "Website Development",
    name: "Starter Website",
    price: "₹2,999",
    subject: "Inquiry: Web Dev Starter Plan (₹2,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Starter Website plan under Website Development (₹2,999 one-time). Please share next steps.",
    defaultService: "Website & Web Platform",
  },
  "web-business": {
    id: "web-business",
    category: "Website Development",
    name: "Business Plan",
    price: "₹7,999",
    subject: "Inquiry: Web Dev Business Plan (₹7,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Business Plan under Website Development (₹7,999 one-time). Please share next steps.",
    defaultService: "Website & Web Platform",
  },
  "web-premium": {
    id: "web-premium",
    category: "Website Development",
    name: "Premium Plan",
    price: "₹14,999",
    subject: "Inquiry: Web Dev Premium Plan (₹14,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Premium Plan under Website Development (₹14,999 one-time). Please share next steps.",
    defaultService: "Website & Web Platform",
  },
  "branding-starter": {
    id: "branding-starter",
    category: "Branding Package",
    name: "Starter Plan",
    price: "₹9,999",
    subject: "Inquiry: Branding Starter Plan (₹9,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Starter Plan under Branding Package (₹9,999 one-time). Please share next steps.",
    defaultService: "UI/UX & Brand Design",
  },
  "branding-growth": {
    id: "branding-growth",
    category: "Branding Package",
    name: "Growth Plan",
    price: "₹19,999",
    subject: "Inquiry: Branding Growth Plan (₹19,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Growth Plan under Branding Package (₹19,999 one-time). Please share next steps.",
    defaultService: "UI/UX & Brand Design",
  },
  "branding-premium": {
    id: "branding-premium",
    category: "Branding Package",
    name: "Premium Plan",
    price: "₹29,999",
    subject: "Inquiry: Branding Premium Plan (₹29,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Premium Plan under Branding Package (₹29,999 one-time). Please share next steps.",
    defaultService: "UI/UX & Brand Design",
  },
  "ecommerce-starter": {
    id: "ecommerce-starter",
    category: "E-Commerce Development",
    name: "Starter Store",
    price: "₹4,999",
    subject: "Inquiry: E-Commerce Starter Store (₹4,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Starter Store plan under E-Commerce Development (₹4,999 one-time). Please share next steps.",
    defaultService: "E-Commerce Store",
  },
  "ecommerce-growth": {
    id: "ecommerce-growth",
    category: "E-Commerce Development",
    name: "Growth Store",
    price: "₹9,999",
    subject: "Inquiry: E-Commerce Growth Store (₹9,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Growth Store plan under E-Commerce Development (₹9,999 one-time). Please share next steps.",
    defaultService: "E-Commerce Store",
  },
  "ecommerce-enterprise": {
    id: "ecommerce-enterprise",
    category: "E-Commerce Development",
    name: "Enterprise Store",
    price: "₹19,999",
    subject: "Inquiry: E-Commerce Enterprise Store (₹19,999 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Enterprise Store plan under E-Commerce Development (₹19,999 one-time). Please share next steps.",
    defaultService: "E-Commerce Store",
  },
  "erp-essential": {
    id: "erp-essential",
    category: "ERP & CRM Solutions",
    name: "Essential ERP",
    price: "₹15,000",
    subject: "Inquiry: Essential ERP Plan (₹15,000 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Essential ERP plan under ERP & CRM Solutions (₹15,000 one-time). Please share next steps.",
    defaultService: "Custom ERP & CRM",
  },
  "erp-professional": {
    id: "erp-professional",
    category: "ERP & CRM Solutions",
    name: "Professional ERP",
    price: "₹35,000",
    subject: "Inquiry: Professional ERP Plan (₹35,000 One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Professional ERP plan under ERP & CRM Solutions (₹35,000 one-time). Please share next steps.",
    defaultService: "Custom ERP & CRM",
  },
  "erp-enterprise": {
    id: "erp-enterprise",
    category: "ERP & CRM Solutions",
    name: "Enterprise ERP",
    price: "Custom",
    subject: "Inquiry: Enterprise ERP Plan (Custom One-Time)",
    message:
      "Hi V2 Labs Global Team, I am interested in the Enterprise ERP plan under ERP & CRM Solutions (Custom one-time quote). Please share next steps.",
    defaultService: "Custom ERP & CRM",
  },
};

export const PLAN_STORAGE_KEY = "v2_selected_plan";

/**
 * Validates a `plan` query parameter or stored key against the strict whitelist.
 */
export function resolvePlanPreset(raw?: string | string[] | null): PlanPreset | null {
  if (!raw) return null;
  const candidate = (Array.isArray(raw) ? raw[0] : raw).trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(PLAN_PRESETS, candidate)) {
    return null;
  }
  return PLAN_PRESETS[candidate];
}

export function saveSelectedPlan(planId?: string): void {
  if (typeof window === "undefined" || !planId) return;
  const valid = resolvePlanPreset(planId);
  if (!valid) return;
  try {
    window.sessionStorage.setItem(PLAN_STORAGE_KEY, valid.id);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function consumeSelectedPlan(): PlanPreset | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(PLAN_STORAGE_KEY);
    return resolvePlanPreset(raw);
  } catch {
    return null;
  }
}
