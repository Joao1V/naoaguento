import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { PREFIX_COOKIE_NAME } from '@/constants/env';

export async function middleware(req: NextRequest) {
   const { pathname, search } = req.nextUrl;

   // Always allow NextAuth routes
   if (pathname.startsWith('/api/auth')) {
      return NextResponse.next();
   }

   // If user is authenticated, redirect away from login to dashboard
   if (pathname.startsWith('/login')) {
      const token = await getToken({
         req,
         secret: process.env.NEXTAUTH_SECRET,
         cookieName: `${PREFIX_COOKIE_NAME}.session-token`,
      });
      if (token) {
         return NextResponse.redirect(new URL('/painel/dashboard', req.url));
      }
      return NextResponse.next();
   }

   // Protect /painel/*
   if (pathname.startsWith('/painel')) {
      const token = await getToken({
         req,
         secret: process.env.NEXTAUTH_SECRET,
         cookieName: `${PREFIX_COOKIE_NAME}.session-token`,
      });
      if (!token) {
         const loginUrl = new URL('/login', req.url);
         loginUrl.searchParams.set('callbackUrl', `${pathname}${search || ''}`);
         return NextResponse.redirect(loginUrl);
      }
   }

   return NextResponse.next();
}

export const config = { matcher: ['/painel/:path*', '/login'] };
