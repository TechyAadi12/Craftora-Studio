import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/seo-website-development-varanasi",
        destination: "/website-development-varanasi",
        statusCode: 301
      },
      {
        source: "/seo-website-development-gorakhpur",
        destination: "/website-development-gorakhpur",
        statusCode: 301
      },
      {
        source: "/seo-website-development-prayagraj",
        destination: "/website-development-prayagraj",
        statusCode: 301
      },
      {
        source: "/seo-website-development-ballia",
        destination: "/website-development-ballia",
        statusCode: 301
      },
      {
        source: "/seo-website-development-ghazipur",
        destination: "/website-development-ghazipur",
        statusCode: 301
      }
    ];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;"
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css"
      }
    }
  }
};

export default nextConfig;
