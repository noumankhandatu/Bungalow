import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/requests.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "madamerealty.nyc3.cdn.digitaloceanspaces.com",
      },
      {
        protocol: "https",
        hostname: "villa-carmen.nyc3.cdn.digitaloceanspaces.com",
      },
      {
        protocol: "https",
        hostname: "le-bungalow.nyc3.cdn.digitaloceanspaces.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/office-spaces",
        destination: "/lands",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
