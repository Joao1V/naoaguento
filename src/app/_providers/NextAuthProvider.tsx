'use client';
import { Session, User } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import { ReactNode, useEffect } from 'react';
import { saveToken } from '@/lib/api/utils/token';

type NextAuthProviderProps = {
   children: ReactNode;
   session: Session | null;
};
export function NextAuthProvider(props: NextAuthProviderProps) {
   const { children, session } = props;

   useEffect(() => {
      if (session?.token) {
         saveToken(session.token);
      }
   }, [session?.token]);
   return (
      <SessionProvider session={session} refetchOnWindowFocus={false}>
         {children}
      </SessionProvider>
   );
}
