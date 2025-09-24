import type { ReactNode } from 'react';
import { NextAuthProvider } from '@/app/_providers/NextAuthProvider';
import ReactQueryProvider from '@/app/_providers/ReactQueryProvider';
import { auth } from '@/app/api/auth';
import { AuthenticationService } from '@/services/authentication';

export default async function Providers({ children }: { children: ReactNode }) {
   return (
      <NextAuthProvider session={null}>
         <ReactQueryProvider>{children}</ReactQueryProvider>
      </NextAuthProvider>
   );
}
