/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.aeroknots.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  // Disable dev overlay in development
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
  },
}

module.exports = nextConfig
