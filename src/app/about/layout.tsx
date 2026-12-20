import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About V2 Labs Global | Mumbai Tech Agency",
  description:
    "Discover V2 Labs Global, a software engineering and web development agency in Mira Bhayandar, Mumbai focused on speed and ownership.",
  path: "/about",
  keywords: [
    "About V2 Labs Global",
    "software company Mira Bhayandar",
    "technology agency Mira Bhayandar",
    "web development team Mumbai",
    "AI solutions company team",
    "custom software architects",
  ],
});

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
