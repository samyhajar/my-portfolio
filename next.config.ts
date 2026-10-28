import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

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
