/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // One address for the site: www and the old workers.dev address → raheemkhan.com
  async redirects() {
    return ["www.raheemkhan.com", "raheem-khan.raheemkhan458.workers.dev"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://raheemkhan.com/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
