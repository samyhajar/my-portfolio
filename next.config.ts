import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

// The imprint shows "[BUSINESS ADDRESS]" until this is set; that must never reach production.
if (process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_BUSINESS_ADDRESS) {
  throw new Error("Set NEXT_PUBLIC_BUSINESS_ADDRESS before deploying to production.");
}

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/SamyHajar_resume_2025_Deutsch.pdf",
      destination: "/Samy_Hajar_Lebenslauf.pdf",
      permanent: true,
    }];
  },
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
};

export default withNextIntl(nextConfig);
