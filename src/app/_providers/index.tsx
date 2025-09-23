import { ReactNode } from 'react';
import { NextAuthProvider } from '@/app/_providers/NextAuthProvider';
import { auth } from '@/app/api/auth';
import { AuthenticationService } from '@/services/authentication';

export default async function Providers({ children }: { children: ReactNode }) {
   const session = await auth();

   if (session) {
      const updatedSession = await AuthenticationService.me();
      session.user = updatedSession.object;
   }
   return <NextAuthProvider session={session}>{children}</NextAuthProvider>;
}
