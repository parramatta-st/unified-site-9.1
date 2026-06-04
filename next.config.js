/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: false },
  experimental: {
    // Keeps local/Vercel builds from spawning too many workers on small machines.
    cpus: 1,
  },
};
module.exports = nextConfig;
