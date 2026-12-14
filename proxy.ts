import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. /_static (inside /public)
     * 4. all root files inside /public (e.g. /favicon.ico)
     */
    "/((?!api/|_next/|_static/|_vercel|images/|[\\w-]+\\.\\w+).*)",
  ],
};

export function proxy(req: NextRequest) {
  const host = req.headers.get('host') || '';
  const [subdomain] = host.split('.');

  const url = req.nextUrl.clone();

  if (url.pathname === '/home') return redirectHome(url);

  if (subdomain === 'contact') {
    if (url.pathname === '/') {
      url.pathname = '/contact';
      return NextResponse.redirect(url);
    }

    return redirectHome(url, false);
  }

  if (subdomain === 'codecore') {
    if (['/', '/privacy-policy', '/manage-data', '/terms-of-service'].includes(url.pathname)) {
      url.pathname = `/codecore${url.pathname}`;
      return NextResponse.rewrite(url);
    }

    return redirectHome(url, false);
  }

  if (subdomain === 'codegrab') {
    if (url.pathname === '/privacy-policy') {
      url.pathname = `/codegrab${url.pathname}`;
      return NextResponse.rewrite(url);
    }

    return redirectHome(url, false);
  }

  if (subdomain === 'recigrab') {
    if (['/', '/privacy-policy', '/manage-data', '/oembed-demo', '/terms-of-service'].includes(url.pathname)) {
      url.pathname = `/recigrab${url.pathname}`;
      return NextResponse.rewrite(url);
    }

    return redirectHome(url, false);
  }

  if (subdomain === 'oneset') {
    if (['/', '/privacy-policy', '/terms-of-service'].includes(url.pathname)) {
      url.pathname = `/oneset${url.pathname}`;
      return NextResponse.rewrite(url);
    }

    return redirectHome(url, false);
  }

  if (subdomain === 'ferne') {
    if (url.pathname === '/.well-known/apple-app-site-association') return NextResponse.next();

    // /l/<token>: invites to shared lists.
    if (['/', '/privacy-policy', '/terms-of-service'].includes(url.pathname) || /^\/l\/[\w-]+$/.test(url.pathname)) {
      url.pathname = `/ferne${url.pathname}`;
      return NextResponse.rewrite(url);
    }

    return redirectHome(url, false);
  }

  return NextResponse.next();
}

function redirectHome(url: NextRequest['nextUrl'], removePath = true) {
  const targetUrl = url.clone();
  targetUrl.host = 'bysaether.com';

  if (removePath) {
    targetUrl.pathname = '/';
    return NextResponse.redirect(targetUrl);
  }

  return NextResponse.rewrite(targetUrl);
}
