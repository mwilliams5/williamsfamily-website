/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "williamsclan.org" }],
        destination: "https://williamsfamily.org/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.williamsclan.org" }],
        destination: "https://williamsfamily.org/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
