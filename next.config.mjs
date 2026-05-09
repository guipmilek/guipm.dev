/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['vm-8ayd52xy495d4m7ex1emjq87.vusercontent.net'],
}

export default nextConfig
