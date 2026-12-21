import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the project root: a stray package-lock.json in the user's home folder
  // otherwise makes Next/Turbopack guess the wrong workspace root.
  turbopack: {
    root: fileURLToPath(new URL('.', import.meta.url)),
  },
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      }
    ],
  },
};

export default nextConfig;
