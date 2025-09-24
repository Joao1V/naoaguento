import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/lib/metronic/_init_metronic.scss';

import type { ReactNode } from 'react';
import Providers from '@/app/_providers';

const geistSans = Geist({
   variable: '--primary-font-family',
   subsets: ['latin'],
});

const geistMono = Geist_Mono({
   variable: '--secondary-font-family',
   subsets: ['latin'],
});

export const metadata: Metadata = {
   title: 'Episcan',
   description:
      'Sistema inteligente de detecção e monitoramento do uso correto de Equipamentos de Proteção Individual (EPIs) através de reconhecimento de imagem.',
};

export default function RootLayout({
   children,
}: Readonly<{
   children: ReactNode;
}>) {
   return (
      <html lang="pt-BR" data-bs-theme="light">
         <body
            data-kt-sticky="true"
            cz-shortcut-listen="true"
            data-kt-sticky-name="app-header-sticky"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} app-default`}
         >
            <Providers>{children}</Providers>
         </body>
      </html>
   );
}
