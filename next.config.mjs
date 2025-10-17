import { createSecureHeaders } from 'next-secure-headers';

const securityHeaders = createSecureHeaders({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'blob:', 'https://*.amazonaws.com'],
      mediaSrc: ["'self'", 'blob:', 'https://*'],
      connectSrc: ["'self'", 'https://*'],
      frameAncestors: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com']
    }
  },
  referrerPolicy: 'strict-origin-when-cross-origin',
  forceHTTPSRedirect: [true, { maxAge: 63072000, includeSubDomains: true, preload: true }]
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
    serverActions: true
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  }
};

export default nextConfig;
