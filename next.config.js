/** @type {import('next').NextConfig} */
const nextConfig = {
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  reactStrictMode: false,

  // Image domains configuration
  images: {
    domains: ['storage.googleapis.com']
  },

  // เพิ่ม CORS headers
  async headers() {
    return [
      {
        // สำหรับ dashboard routes
        source: '/dashboard/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Credentials',
            value: 'true'
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.NEXT_PUBLIC_ADMIN_AFF_URL || '*'
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET,POST,OPTIONS'
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'X-Requested-With,Content-Type,Authorization,API-KEY'
          }
        ]
      }
    ]
  },

  // เพิ่ม rewrites สำหรับ handle paths ที่มี NEXT_PUBLIC_APP_URL
  async rewrites() {
    if (process.env.NEXT_PUBLIC_APP_URL) {
      return [
        {
          source: '/dashboard',
          destination: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`
        },
        {
          source: '/dashboard/:path*',
          destination: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/:path*`
        }
      ]
    }

    return []
  }
}

module.exports = nextConfig
