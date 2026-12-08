import { NextResponse, type NextRequest } from 'next/server';

// NOTE: this file lives in src/ (not the project root). Next.js only loads middleware from
// src/middleware.ts when the app uses a src/ directory.
//
// Lightweight gate: only checks that a session cookie EXISTS, not that it is valid.
// Real authorization is done server-side by verifySessionCookie() in src/lib/auth-server.ts
// (admin page and API routes). Never treat this middleware as the only protection.

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const hasSession = req.cookies.get('__session')?.value;
    if (!hasSession) {
      const url = req.nextUrl.clone();
      url.pathname = '/login';
      url.search = '';
      url.searchParams.set('next', req.nextUrl.pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};