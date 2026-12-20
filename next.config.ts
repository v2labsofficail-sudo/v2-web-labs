import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  allowedDevOrigins: ['192.168.1.11'],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tse3.mm.bing.net",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
      {
        protocol: "https",
        hostname: "businessfinancing.co.uk",
      },
      {
        protocol: "https",
        hostname: "media.istockphoto.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "v2labsglobal.com" }],
        destination: "https://www.v2labsglobal.com/:path*",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          { type: "host", value: "www.v2labsglobal.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://www.v2labsglobal.com/:path*",
        statusCode: 301,
      },
      {
        source: "/plan",
        destination: "/plans/web-development",
        statusCode: 301,
      },
      {
        source: "/plans",
        destination: "/plans/web-development",
        statusCode: 301,
      },
      {
        source: "/locations/mira-road",
        destination: "/locations/mira-bhayandar",
        statusCode: 301,
      },
      {
        source: "/services/web-platform",
        destination: "/services/web-development",
        statusCode: 301,
      },
      {
        source: "/services/web-development/custom-website",
        destination: "/services/website-development",
        statusCode: 301,
      },
      {
        source: "/services/shopify-development",
        destination: "/services/web-development/shopify",
        statusCode: 301,
      },
      {
        source: "/services/wordpress-development",
        destination: "/services/web-development/wordpress",
        statusCode: 301,
      },
      {
        source: "/services/ecommerce-development",
        destination: "/services/web-development/ecommerce",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
