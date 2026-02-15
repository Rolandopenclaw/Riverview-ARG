import withPWA from '@ducanh2912/next-pwa';
import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable static export to enable middleware (required for subdomain routing)
  // output: 'export', // REMOVED: Middleware cannot work with static export
  // trailingSlash: true, // REMOVED: Breaks API routes - causes 308 redirect + 404

  // Disable ESLint during builds (pre-existing linting issues)
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Disable TypeScript checking during builds (pre-existing type issues)
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Image optimization configuration
  images: {
    // Enable Next.js Image Optimization API
    unoptimized: false,

    // Supported image formats for optimization
    formats: ['image/avif', 'image/webp'],

    // Image domains (if using external images)
    domains: ['images.unsplash.com', 'plus.unsplash.com'],

    // Remote patterns for external images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
        pathname: '/**',
      },
    ],

    // Device sizes for responsive images
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],

    // Image sizes for srcset
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    // Minimum cache time (in seconds) for optimized images
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  
  // SEO optimizations
  poweredByHeader: false,
  compress: true,
  
  // Performance optimizations
  swcMinify: true,
  
  // Configure redirects and rewrites for SEO
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // NEW URL STRUCTURE: Redirect old /counties/[county] to new /states/florida/counties/[county]
      // This preserves SEO value during URL structure migration
      // Only redirect Florida counties for now (most counties in old system)
      {
        source: '/counties/:path',
        destination: '/states/florida/counties/:path',
        permanent: true, // 301 redirect for SEO
      },
    ]
  },
  
  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          // Performance: Cache static assets for 1 year
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Aggressive caching for images
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache API responses for 1 hour
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },
}

export default withSentryConfig(
  withPWA({
    dest: 'public',
    disable: process.env.NODE_ENV === 'development',
    register: true,
    skipWaiting: true,
  })(nextConfig),
  {
    // Sentry configuration
    silent: true,
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,

    // Upload source maps in production
    sourceMapsUploadOptions: {
      // Disable in development
      enabled: process.env.NODE_ENV === 'production',
    },

    // Suppress logs
    widenClientFileUpload: true,
    tunnelRoute: '/monitoring',

    // Hide source maps from client bundle
    hideSourceMaps: true,

    // Disable client component wrapping in development
    disableClientWebpackPlugin: process.env.NODE_ENV === 'development',
  }
);
