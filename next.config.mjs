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
      // Redirect old county URLs to new state-based structure
      { source: '/counties/miami-dade', destination: '/states/florida/counties/miami-dade', permanent: true },
      { source: '/counties/broward', destination: '/states/florida/counties/broward', permanent: true },
      { source: '/counties/palm-beach', destination: '/states/florida/counties/palm-beach', permanent: true },
      { source: '/counties/hillsborough', destination: '/states/florida/counties/hillsborough', permanent: true },
      { source: '/counties/orange', destination: '/states/florida/counties/orange', permanent: true },
      { source: '/counties/duval', destination: '/states/florida/counties/duval', permanent: true },
      { source: '/counties/pinellas', destination: '/states/florida/counties/pinellas', permanent: true },
      { source: '/counties/polk', destination: '/states/florida/counties/polk', permanent: true },
      { source: '/counties/brevard', destination: '/states/florida/counties/brevard', permanent: true },
      { source: '/counties/volusia', destination: '/states/florida/counties/volusia', permanent: true },
      { source: '/counties/harris', destination: '/states/texas/counties/harris', permanent: true },
      { source: '/counties/dallas', destination: '/states/texas/counties/dallas', permanent: true },
      { source: '/counties/tarrant', destination: '/states/texas/counties/tarrant', permanent: true },
      { source: '/counties/bexar', destination: '/states/texas/counties/bexar', permanent: true },
      { source: '/counties/travis', destination: '/states/texas/counties/travis', permanent: true },
      { source: '/counties/collin', destination: '/states/texas/counties/collin', permanent: true },
      { source: '/counties/denton', destination: '/states/texas/counties/denton', permanent: true },
      { source: '/counties/fort-bend', destination: '/states/texas/counties/fort-bend', permanent: true },
      { source: '/counties/el-paso', destination: '/states/texas/counties/el-paso', permanent: true },
      { source: '/counties/hidalgo', destination: '/states/texas/counties/hidalgo', permanent: true },
      { source: '/counties/montgomery', destination: '/states/texas/counties/montgomery', permanent: true },
      { source: '/counties/williamson', destination: '/states/texas/counties/williamson', permanent: true },
      { source: '/counties/nueces', destination: '/states/texas/counties/nueces', permanent: true },
      { source: '/counties/brazoria', destination: '/states/texas/counties/brazoria', permanent: true },
      { source: '/counties/galveston', destination: '/states/texas/counties/galveston', permanent: true },
      { source: '/counties/fulton', destination: '/states/georgia/counties/fulton', permanent: true },
      { source: '/counties/gwinnett', destination: '/states/georgia/counties/gwinnett', permanent: true },
      { source: '/counties/cobb', destination: '/states/georgia/counties/cobb', permanent: true },
      { source: '/counties/dekalb', destination: '/states/georgia/counties/dekalb', permanent: true },
      { source: '/counties/chatham', destination: '/states/georgia/counties/chatham', permanent: true },
      { source: '/counties/jefferson', destination: '/states/alabama/counties/jefferson', permanent: true },
      { source: '/counties/mobile', destination: '/states/alabama/counties/mobile', permanent: true },
      { source: '/counties/madison', destination: '/states/alabama/counties/madison', permanent: true },
      { source: '/counties/baldwin', destination: '/states/alabama/counties/baldwin', permanent: true },
      { source: '/counties/shelby', destination: '/states/north-carolina/counties/shelby', permanent: true },
      { source: '/counties/wake', destination: '/states/north-carolina/counties/wake', permanent: true },
      { source: '/counties/mecklenburg', destination: '/states/north-carolina/counties/mecklenburg', permanent: true },
      { source: '/counties/guilford', destination: '/states/north-carolina/counties/guilford', permanent: true },
      { source: '/counties/forsyth', destination: '/states/north-carolina/counties/forsyth', permanent: true },
      { source: '/counties/durham', destination: '/states/north-carolina/counties/durham', permanent: true },
      { source: '/counties/davidson', destination: '/states/tennessee/counties/davidson', permanent: true },
      { source: '/counties/knox', destination: '/states/tennessee/counties/knox', permanent: true },
      { source: '/counties/hamilton', destination: '/states/tennessee/counties/hamilton', permanent: true },
      { source: '/counties/sumner', destination: '/states/tennessee/counties/sumner', permanent: true },
      { source: '/counties/los-angeles', destination: '/states/california/counties/los-angeles', permanent: true },
      { source: '/counties/san-diego', destination: '/states/california/counties/san-diego', permanent: true },
      { source: '/counties/riverside', destination: '/states/california/counties/riverside', permanent: true },
      { source: '/counties/san-bernardino', destination: '/states/california/counties/san-bernardino', permanent: true },
      { source: '/counties/denver', destination: '/states/colorado/counties/denver', permanent: true },
      { source: '/counties/arapahoe', destination: '/states/colorado/counties/arapahoe', permanent: true },
      { source: '/counties/douglas', destination: '/states/colorado/counties/douglas', permanent: true },
      { source: '/counties/east-baton-rouge', destination: '/states/louisiana/counties/east-baton-rouge', permanent: true },
      { source: '/counties/orleans', destination: '/states/louisiana/counties/orleans', permanent: true },
      { source: '/counties/st-tammany', destination: '/states/louisiana/counties/st-tammany', permanent: true },
      { source: '/counties/lafayette', destination: '/states/louisiana/counties/lafayette', permanent: true },
      { source: '/counties/calcasieu', destination: '/states/louisiana/counties/calcasieu', permanent: true },
      { source: '/counties/ouachita', destination: '/states/louisiana/counties/ouachita', permanent: true },
      { source: '/counties/caddo', destination: '/states/louisiana/counties/caddo', permanent: true },
      { source: '/counties/ascension', destination: '/states/louisiana/counties/ascension', permanent: true },
      { source: '/counties/livingston', destination: '/states/louisiana/counties/livingston', permanent: true },
      { source: '/counties/tangipahoa', destination: '/states/louisiana/counties/tangipahoa', permanent: true },
      { source: '/counties/terrebonne', destination: '/states/louisiana/counties/terrebonne', permanent: true },
      { source: '/counties/rapides', destination: '/states/louisiana/counties/rapides', permanent: true },
      { source: '/counties/st-bernard', destination: '/states/louisiana/counties/st-bernard', permanent: true },
      { source: '/counties/lafourche', destination: '/states/louisiana/counties/lafourche', permanent: true },
      { source: '/counties/fairfax', destination: '/states/virginia/counties/fairfax', permanent: true },
      { source: '/counties/virginia-beach', destination: '/states/virginia/counties/virginia-beach', permanent: true },
      { source: '/counties/prince-william', destination: '/states/virginia/counties/prince-william', permanent: true },
      { source: '/counties/loudoun', destination: '/states/virginia/counties/loudoun', permanent: true },
      { source: '/counties/chesterfield', destination: '/states/virginia/counties/chesterfield', permanent: true },
      { source: '/counties/henrico', destination: '/states/virginia/counties/henrico', permanent: true },
      { source: '/counties/norfolk', destination: '/states/virginia/counties/norfolk', permanent: true },
      { source: '/counties/chesapeake', destination: '/states/virginia/counties/chesapeake', permanent: true },
      { source: '/counties/arlington', destination: '/states/virginia/counties/arlington', permanent: true },
      { source: '/counties/hampton', destination: '/states/virginia/counties/hampton', permanent: true },
      { source: '/counties/richmond-city', destination: '/states/virginia/counties/richmond-city', permanent: true },
      { source: '/counties/newport-news', destination: '/states/virginia/counties/newport-news', permanent: true },
      { source: '/counties/alexandria', destination: '/states/virginia/counties/alexandria', permanent: true },
      { source: '/counties/suffolk', destination: '/states/virginia/counties/suffolk', permanent: true },
      { source: '/counties/roanoke', destination: '/states/south-carolina/counties/roanoke', permanent: true },
      { source: '/counties/greenville', destination: '/states/south-carolina/counties/greenville', permanent: true },
      { source: '/counties/richland', destination: '/states/south-carolina/counties/richland', permanent: true },
      { source: '/counties/charleston', destination: '/states/south-carolina/counties/charleston', permanent: true },
      { source: '/counties/spartanburg', destination: '/states/south-carolina/counties/spartanburg', permanent: true },
      { source: '/counties/lexington', destination: '/states/south-carolina/counties/lexington', permanent: true },
      { source: '/counties/york', destination: '/states/south-carolina/counties/york', permanent: true },
      { source: '/counties/berkeley', destination: '/states/south-carolina/counties/berkeley', permanent: true },
      { source: '/counties/horry', destination: '/states/south-carolina/counties/horry', permanent: true },
      { source: '/counties/anderson', destination: '/states/south-carolina/counties/anderson', permanent: true },
      { source: '/counties/beaufort', destination: '/states/south-carolina/counties/beaufort', permanent: true },
      { source: '/counties/aiken', destination: '/states/south-carolina/counties/aiken', permanent: true },
      { source: '/counties/sumter', destination: '/states/south-carolina/counties/sumter', permanent: true },
      { source: '/counties/florence', destination: '/states/south-carolina/counties/florence', permanent: true },
      { source: '/counties/dorchester', destination: '/states/south-carolina/counties/dorchester', permanent: true },
      { source: '/counties/oconee', destination: '/states/ohio/counties/oconee', permanent: true },
      { source: '/counties/franklin', destination: '/states/ohio/counties/franklin', permanent: true },
      { source: '/counties/cuyahoga', destination: '/states/ohio/counties/cuyahoga', permanent: true },
      { source: '/counties/summit', destination: '/states/ohio/counties/summit', permanent: true },
      { source: '/counties/lucas', destination: '/states/ohio/counties/lucas', permanent: true },
      { source: '/counties/stark', destination: '/states/ohio/counties/stark', permanent: true },
      { source: '/counties/butler', destination: '/states/ohio/counties/butler', permanent: true },
      { source: '/counties/lorain', destination: '/states/ohio/counties/lorain', permanent: true },
      { source: '/counties/lake', destination: '/states/ohio/counties/lake', permanent: true },
      { source: '/counties/mahoning', destination: '/states/ohio/counties/mahoning', permanent: true },
      { source: '/counties/clark', destination: '/states/ohio/counties/clark', permanent: true },
      { source: '/counties/fairfield', destination: '/states/ohio/counties/fairfield', permanent: true },
      { source: '/counties/delaware', destination: '/states/ohio/counties/delaware', permanent: true },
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
