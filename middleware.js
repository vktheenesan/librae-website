// middleware.js — Next.js middleware for CORS + subdomain routing
// Supports CAHAYA desktop client CORS + india.librae.work routing

import { NextResponse } from 'next/server';

// Origins allowed for CORS (CAHAYA desktop client)
const ALLOWED_ORIGINS = [
  /^http:\/\/localhost(:\d+)?$/,
  /^http:\/\/127\.0\.0\.1(:\d+)?$/,
  /^tauri:\/\/localhost$/,
];

function isAllowedOrigin(origin) {
  if (!origin) return false;
  return ALLOWED_ORIGINS.some((pattern) => pattern.test(origin));
}

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const origin = request.headers.get('origin') || '';
  const host = request.headers.get('host') || '';

  // ── 1. Subdomain routing for india.librae.work ──
  if (host.startsWith('india.')) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/india', request.url));
    }
    if (pathname === '/sitemap.xml') {
      return NextResponse.rewrite(new URL('/api/sitemap/india', request.url));
    }
    if (pathname === '/robots.txt') {
      return NextResponse.rewrite(new URL('/api/robots/india', request.url));
    }
  }

  // ── 2. Subdomain routing for lato.librae.work ──
  if (host.startsWith('lato.')) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/lato', request.url));
    }
    if (pathname === '/sitemap.xml') {
      return NextResponse.rewrite(new URL('/api/sitemap/lato', request.url));
    }
    if (pathname === '/robots.txt') {
      return NextResponse.rewrite(new URL('/api/robots/lato', request.url));
    }
  }

  // ── 2. CORS for /api/* routes ──
  if (pathname.startsWith('/api/')) {
    if (request.method === 'OPTIONS') {
      const res = new NextResponse(null, { status: 204 });
      if (isAllowedOrigin(origin)) {
        res.headers.set('Access-Control-Allow-Origin', origin);
      } else {
        res.headers.set('Access-Control-Allow-Origin', '*');
      }
      res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
      res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Session-Id');
      res.headers.set('Access-Control-Max-Age', '86400');
      return res;
    }

    const res = NextResponse.next();
    if (isAllowedOrigin(origin)) {
      res.headers.set('Access-Control-Allow-Origin', origin);
    } else {
      res.headers.set('Access-Control-Allow-Origin', '*');
    }
    res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Session-Id');
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/:path*',
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm)$).*)',
  ],
};
