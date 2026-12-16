import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV === 'development'

// Pages are static, so a per-request nonce is not available (it forces dynamic rendering).
// 'unsafe-inline' for scripts covers Next's inline bootstrap; nothing on the site renders user HTML.
// Pattern from node_modules/next/dist/docs/app/guides/content-security-policy.md, "Without Nonces".
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A stray bun.lock in D:\ otherwise makes Turbopack guess the wrong workspace root.
  turbopack: { root: __dirname },
  // Human Signals article pictures (lib/content/signals.ts). They pass through the image optimiser, so the
  // browser still loads them from this origin and the CSP's img-src stays 'self'.
  images: { remotePatterns: [new URL('https://www.humansignals.in/images/**')] },
  // calmtree.in's two pricing sub-pages are sections of /pricing here; their old addresses keep working.
  async redirects() {
    return [
      { source: '/pricing/individuals', destination: '/pricing#individuals', permanent: true },
      { source: '/pricing/organizations', destination: '/pricing#organisations', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
    ]
  },
}

export default nextConfig
