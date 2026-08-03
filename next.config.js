/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['barombienergies.com', 'images.unsplash.com'],
    unoptimized: true,
  }
}
module.exports = nextConfig
