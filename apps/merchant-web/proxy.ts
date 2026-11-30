import { updateSession } from '@krinly/web-auth/proxy';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Isolated sales-demo gate — active only when KRINLY_DEMO_MODE=1, set only on that Railway
 * service and never on a real deployment. Runs instead of (never before) `updateSession`, so the
 * demo makes no Supabase call and needs no Supabase project configured. Fails closed: missing
 * credentials deny every request rather than letting it through.
 */
function demoGate(request: NextRequest): NextResponse {
  const demoUser = process.env.KRINLY_DEMO_USER;
  const demoPassword = process.env.KRINLY_DEMO_PASSWORD;
  const expected =
    demoUser && demoPassword ? `Basic ${btoa(`${demoUser}:${demoPassword}`)}` : null;
  if (!expected || request.headers.get('authorization') !== expected) {
    return new NextResponse('Authentication required', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Krinly demo"' },
    });
  }
  if (!request.nextUrl.pathname.startsWith('/preview')) {
    return NextResponse.redirect(new URL('/preview', request.url));
  }
  return NextResponse.next();
}

export function proxy(request: NextRequest) {
  if (process.env.KRINLY_DEMO_MODE === '1') return demoGate(request);
  return updateSession(request, {
    publicPaths: ['/login', '/signup', '/forgot-password', '/auth'],
    signInPath: '/login',
  });
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|healthz|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
