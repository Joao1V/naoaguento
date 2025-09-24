import type { NextRequest } from 'next/server';
import {
   COOKIE_MAX_AGE_30_DAYS,
   COOKIE_NAME_LAST_MONITORED_COMPANY,
} from '@/app/api/helpers/constants';
import { ok, problem } from '@/app/api/helpers/http';

export async function POST(req: NextRequest) {
   try {
      const body = await req.json().catch(() => ({}));
      const identifier = body?.identifier as string | undefined;

      if (!identifier) {
         return problem({
            status: 400,
            title: 'Bad Request',
            detail: 'identifier is required',
            code: 'IDENTIFIER_REQUIRED',
         });
      }

      const res = ok({ identifier });
      res.cookies.set({
         name: COOKIE_NAME_LAST_MONITORED_COMPANY,
         value: identifier,
         httpOnly: true,
         path: '/',
         sameSite: 'lax',
         secure: process.env.NODE_ENV === 'production',
         // 30 days
         maxAge: COOKIE_MAX_AGE_30_DAYS,
      });
      return res;
   } catch (e) {
      return problem({ status: 500, title: 'Internal Server Error', detail: 'unknown error' });
   }
}

export async function GET(req: NextRequest) {
   const identifier = req.cookies.get(COOKIE_NAME_LAST_MONITORED_COMPANY)?.value || null;
   return ok({ identifier });
}

export async function DELETE() {
   const res = ok({});
   res.cookies.set({
      name: COOKIE_NAME_LAST_MONITORED_COMPANY,
      value: '',
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 0,
   });
   return res;
}
