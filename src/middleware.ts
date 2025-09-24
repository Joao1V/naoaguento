import { NextResponse } from 'next/server';
import { withAuth } from 'next-auth/middleware';
import { COOKIE_NAME_LAST_MONITORED_COMPANY } from '@/app/api/helpers/constants';
import { hasActiveSession } from '@/app/api/helpers/utils';

const middleware = withAuth(
   (req) => {
      const { pathname } = req.nextUrl;

      if (pathname === '/painel' || pathname === '/painel/') {
         const identifier = req.cookies.get(COOKIE_NAME_LAST_MONITORED_COMPANY)?.value;
         if (identifier) {
            const url = req.nextUrl.clone();
            url.pathname = `/painel/${identifier}/dashboard`;
            return NextResponse.redirect(url);
         }
      }

      if (pathname === '/login' || pathname === '/login/') {
         const identifier = req.cookies.get(COOKIE_NAME_LAST_MONITORED_COMPANY)?.value;
         if (identifier && hasActiveSession(req)) {
            const url = req.nextUrl.clone();
            url.pathname = `/painel/${identifier}/dashboard`;
            return NextResponse.redirect(url);
         }
      }

      return NextResponse.next();
   },
   {
      callbacks: {
         authorized: ({ req }) => {
            const pathname = req.nextUrl.pathname;
            if (pathname === '/painel' || pathname.startsWith('/painel/')) {
               return hasActiveSession(req);
            }
            return true;
         },
      },
      cookies: {
         sessionToken: {
            name: COOKIE_NAME_LAST_MONITORED_COMPANY,
         },
      },
   },
);

export default middleware;

export const config = {
   matcher: ['/painel/:path*', '/login', '/login/'],
};
