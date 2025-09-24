'use client';

import { useEffect } from 'react';

export default function GlobalError({
   error,
   reset,
}: {
   error: Error & { digest?: string };
   reset: () => void;
}) {
   useEffect(() => {
      console.log('Global Error:', error);
      console.log('Error message:', error.message);
      console.log('Error stack:', error.stack);
      console.log('Error digest:', error.digest);

      console.error('Global Error:', error);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      console.error('Error digest:', error.digest);

      console.error('Detailed error:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
   }, [error]);

   return (
      // biome-ignore lint/a11y/useHtmlLang: <explanation>
      <html>
         <body>
            <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
               <h2>Algo deu errado!</h2>
               <p>Erro: {error.message}</p>
               {error.digest && <p>Digest: {error.digest}</p>}
               {process.env.NODE_ENV === 'development' && (
                  <details style={{ marginTop: '20px' }}>
                     <summary>Stack Trace</summary>
                     <pre style={{ background: '#f5f5f5', padding: '10px', overflow: 'auto' }}>
                        {error.stack}
                     </pre>
                  </details>
               )}
               <button
                  type={'button'}
                  onClick={() => reset()}
                  style={{
                     marginTop: '20px',
                     padding: '10px 20px',
                     background: '#0070f3',
                     color: 'white',
                     border: 'none',
                     borderRadius: '4px',
                     cursor: 'pointer',
                  }}
               >
                  Tentar novamente
               </button>
            </div>
         </body>
      </html>
   );
}
