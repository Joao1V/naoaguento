'use client';
import { type Session, User } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import { type ReactNode, useEffect, useRef } from 'react';
import { saveToken } from '@/lib/api/utils/token';

type NextAuthProviderProps = {
   children: ReactNode;
   session: Session | null;
};
export function NextAuthProvider(props: NextAuthProviderProps) {
   const { children, session } = props;
   const savedTokenRef = useRef(false);

   if (session?.token && !savedTokenRef.current) {
      saveToken(session?.token);
      savedTokenRef.current = true;
   }

   return (
      <SessionProvider session={session} refetchOnWindowFocus={false}>
         {children}
      </SessionProvider>
   );
}
