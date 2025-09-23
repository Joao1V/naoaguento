'use client';

import { signOut, useSession } from 'next-auth/react';

export default function DashboardPage() {
   const { data } = useSession();
   const userName = data?.user?.person?.name || data?.user?.identifier || 'Usuário';

   return (
      <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
         <header
            style={{
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'space-between',
               padding: '12px 16px',
               borderBottom: '1px solid #eee',
               position: 'sticky',
               top: 0,
               background: '#fff',
               zIndex: 10,
            }}
         >
            <div style={{ fontWeight: 600 }}>Painel • Dashboard</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
               <span style={{ color: '#555', fontSize: 14 }}>Olá, {userName}</span>
               <button
                  type={'button'}
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  style={{
                     padding: '8px 12px',
                     borderRadius: 8,
                     background: '#111',
                     color: '#fff',
                  }}
               >
                  Deslogar
               </button>
            </div>
         </header>

         <main style={{ padding: 16 }}>
            <h1 style={{ marginBottom: 8 }}>Dashboard</h1>
            <p>Você está autenticado. Este é um placeholder do seu dashboard.</p>
         </main>
      </div>
   );
}
