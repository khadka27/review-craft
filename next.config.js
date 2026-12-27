/** @type {import('next').NextConfig} */
// Enhanced Next.js configuration for production-ready ReviewCraft

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Production optimizations
  reactStrictMode: true,
  poweredByHeader: false,

  // Image optimization - only includes actually used domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'thispersondoesnotexist.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.generated.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'jsonplaceholder.typicode.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'source.boringavatars.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
        port: '',
        pathname: '/**',
      },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      },
      {
        source: '/(.*)\\.(png|jpg|jpeg|gif|webp|svg|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },

  // Environment variables
  env: {
    SITE_NAME: 'ReviewCraft',
    SITE_DESCRIPTION: 'Browser-Based UI Mockup & Social Proof Prototyping Workspace'
  },

  // Compression
  compress: true,

  // Experimental features for better performance
  experimental: {
    scrollRestoration: true,
  },

  // Redirects
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/platforms/business-reviews',
        destination: '/platforms/reviews',
        permanent: true,
      },
      {
        source: '/payment/phonepay',
        destination: '/payment/phonepe',
        permanent: true,
      },
      {
        source: '/payment/gpay',
        destination: '/payment/googlepay',
        permanent: true,
      },
      {
        source: '/payment/googlewallet',
        destination: '/payment/googlepay',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'fakereviewgenerator.com',
          },
        ],
        destination: 'https://www.fakereviewgenerator.com/:path*',
        permanent: true,
      },
    ];
  },

  // Analytics and tracking
  async rewrites() {
    return [
      {
        source: '/analytics/:path*',
        destination: 'https://www.google-analytics.com/:path*'
      }
    ];
  }
};

module.exports = nextConfig;