import { NextResponse } from 'next/server';

export function middleware(request) {
  var ferias = String(process.env.MODO_FERIAS || '').toLowerCase() === 'true';
  if (!ferias) return NextResponse.next();

  var url = request.nextUrl.clone();
  url.pathname = '/ferias';
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    '/((?!api|admin|ferias|_next|images|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)',
  ],
};
