/** @type {import('next').NextConfig} */

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js hydrates pages with inline scripts/styles, so those two need 'unsafe-inline'.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  // Local images and the Supabase API used by the application form.
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://gstcmcpwusvowoabzhzj.supabase.co wss://gstcmcpwusvowoabzhzj.supabase.co",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'"
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(self), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()'
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' }
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Only serve local images through the optimizer (no remote image fetching).
    remotePatterns: []
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders
      }
    ];
  }
};

export default nextConfig;
