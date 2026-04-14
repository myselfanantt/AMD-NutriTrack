import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const role = request.cookies.get('nutritrack_auth_role')?.value;
  const { pathname } = request.nextUrl;

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Protect user dashboard and recommendations
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/recommendations')) {
    if (!role) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // If logged in, don't allow access to login/register
  if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
    if (role) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/recommendations/:path*', '/login', '/register'],
};
