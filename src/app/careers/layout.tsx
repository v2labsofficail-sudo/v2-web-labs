import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Remote Careers | Open Software & Media Roles",
  description:
    "Apply for 100% remote careers at V2 Labs Global across India. Open roles include Video Editor and Digital Marketing Specialist.",
  path: "/careers",
  keywords: [
    "Remote Video Editor jobs India",
    "Remote Digital Marketer jobs",
    "Work from home video editor",
    "Remote performance marketing jobs",
    "V2 Labs Global careers",
    "Remote SEO specialist jobs",
  ],
});

export default function CareersLayout({ children }: { children: ReactNode }) {
  return children;
}
