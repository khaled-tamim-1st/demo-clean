/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'date-fns'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.democleankw.com' }],
        destination: 'https://democleankw.com/:path*',
        permanent: true,
      },
      {
        source: '/coverage/al-asimah',
        destination: '/coverage/capital',
        permanent: true,
      },
      { source: '/coverage/capital/sharq', destination: '/coverage/capital', permanent: true },
      { source: '/coverage/capital/rawda', destination: '/coverage/capital', permanent: true },
      { source: '/coverage/capital/shuwaikh', destination: '/coverage/capital', permanent: true },
      { source: '/coverage/farwaniya/ardiya', destination: '/coverage/farwaniya', permanent: true },
      { source: '/coverage/farwaniya/andalus', destination: '/coverage/farwaniya', permanent: true },
      { source: '/coverage/mubarak-al-kabeer/adan', destination: '/coverage/mubarak-al-kabeer', permanent: true },
      { source: '/coverage/ahmadi/mahboula', destination: '/coverage/ahmadi', permanent: true },
      { source: '/coverage/ahmadi/sabah-al-ahmad', destination: '/coverage/ahmadi', permanent: true },
      { source: '/coverage/ahmadi/wafra-khiran', destination: '/coverage/ahmadi', permanent: true },
      { source: '/coverage/jahra/saad-al-abdullah', destination: '/coverage/jahra', permanent: true },
      { source: '/coverage/jahra/abdali-kabd', destination: '/coverage/jahra', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
