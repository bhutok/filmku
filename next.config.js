/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ['cheerio', 'axios'],
  },
  // Penting untuk Railway & VPS
  output: 'standalone',
};

module.exports = nextConfig;
