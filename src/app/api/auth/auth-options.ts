import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { NEXTAUTH_PREFIX_COOKIE_NAME, SESSION_MAX_AGE } from '@/app/api/helpers/constants';
import { IS_PRODUCTION } from '@/constants/env';
import { AuthenticationService } from '@/services/authentication';

export const authOptions: NextAuthOptions = {
   secret: process.env.NEXTAUTH_SECRET,
   session: {
      strategy: 'jwt',
      maxAge: SESSION_MAX_AGE,
   },
   debug: true,
   pages: {
      signIn: '/login',
   },
   providers: [
      CredentialsProvider({
         type: 'credentials',
         name: 'Credentials',
         id: 'credentials',

         credentials: {
            login: { label: 'Login', type: 'text' },
            password: { label: 'Password', type: 'password' },
         },
         async authorize(credentials) {
            if (!credentials?.login || !credentials?.password) return null;
            try {
               const res = await AuthenticationService.login(credentials);

               if (!res?.executed || !res?.userIdentified || !res?.object) {
                  throw new Error(res?.message || 'Ocorreu um erro desconhecido');
               }

               return {
                  ...res.object,
                  access: { token: res.userToken || res.object?.access?.token },
               };
            } catch (err) {
               throw err;
            }
         },
      }),
   ],

   callbacks: {
      async jwt({ token, user }) {
         // On sign in, persist the complete user
         if (user) {
            token.user = user;
            // Optional: also expose a flat token for convenience
            const accessToken = user?.access?.token;
            if (accessToken) {
               token.access = { token: accessToken };
            }
         }
         return token;
      },
      async session({ session, token }) {
         // Attach user and token to the session
         session.user = token.user;
         session.token = token.access?.token || token.user?.access?.token;
         return session;
      },
   },
   cookies: {
      sessionToken: {
         name: `${NEXTAUTH_PREFIX_COOKIE_NAME}.session-token`,
         options: {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            secure: IS_PRODUCTION,
         },
      },
      callbackUrl: {
         name: `${NEXTAUTH_PREFIX_COOKIE_NAME}.callback-url`,
         options: {
            sameSite: 'lax',
            path: '/',
            secure: IS_PRODUCTION,
         },
      },
      csrfToken: {
         name: `${NEXTAUTH_PREFIX_COOKIE_NAME}.csrf-token`,
         options: {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            secure: IS_PRODUCTION,
         },
      },
   },
};
