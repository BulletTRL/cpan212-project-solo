import { NextResponse } from 'next/server';

const SESSION_COOKIE_NAME = 'plateplan.sid';

export function proxy(request) {
  if (request.cookies.has(SESSION_COOKIE_NAME)) {
    return NextResponse.next();
  }
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/plans/new', '/plans/:id/edit'],
};
