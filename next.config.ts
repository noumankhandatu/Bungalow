import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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

export default nextConfig;
