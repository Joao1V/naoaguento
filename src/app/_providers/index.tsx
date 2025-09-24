import { connection } from 'next/server';
import type { ReactNode } from 'react';
import { NextAuthProvider } from '@/app/_providers/NextAuthProvider';
import ReactQueryProvider from '@/app/_providers/ReactQueryProvider';

export default async function Providers({ children }: { children: ReactNode }) {
   await connection();
   return (
      <NextAuthProvider session={null}>
         <ReactQueryProvider>{children}</ReactQueryProvider>
      </NextAuthProvider>
   );
}
