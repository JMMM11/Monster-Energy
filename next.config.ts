import type { NextConfig } from 'next'
import { EN_PATHS } from './lib/i18n'

const dev = process.env.NODE_ENV === 'development'
// 'unsafe-inline' stays for scripts because static pages carry Next's inline bootstrap; nonces would force every page to be dynamic.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ['image/avif', 'image/webp'], qualities: [60, 75, 85], minimumCacheTTL: 2678400 },
  // Next guesses the route of a new link from the ones it has seen. After /en it takes /faq for the home page in a language called "faq", because the
  // rewrites below are unknown to the browser, and the preload answers 404.
  experimental: { optimisticRouting: false },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        ...Object.entries(EN_PATHS).filter(([es, en]) => es !== en).map(([es, en]) => ({ source: `/en/${en}/:path*`, destination: `/en/${es}/:path*` })),
        { source: '/:path((?!en(?:/|$)|es(?:/|$)|_next(?:/|$)).*)', destination: '/es/:path' },
      ],
      fallback: [],
    }
  },
  async redirects() {
    return [
      { source: '/es/:path*', destination: '/:path*', permanent: true },
      ...Object.entries(EN_PATHS).filter(([es, en]) => es !== en).map(([es, en]) => ({ source: `/en/${es}/:path*`, destination: `/en/${en}/:path*`, permanent: true })),
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
    ]
  },
}
export default config
