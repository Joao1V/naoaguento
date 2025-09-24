'use client';

import type { ReactNode } from 'react';
import { Toolbar } from '@/feature/panel/layout';

type AppWrapperProps = {
   children: ReactNode;
};
export function AppWrapper(props: AppWrapperProps) {
   return (
      <div className={'d-flex flex-column flex-root app-root'}>
         <div className="app-page  flex-column flex-column-fluid ">
            <div className="app-wrapper  flex-column flex-row-fluid ">
               <Toolbar />
               <div className={'app-container  container-xxl '}>
                  <main className="app-main flex-column flex-row-fluid ">
                     <div className={'d-flex flex-column flex-column-fluid'}>
                        <div className={'app-content'}>{props.children}</div>
                     </div>
                     {/*<Footer />*/}
                  </main>
               </div>
            </div>
         </div>
      </div>
   );
}
