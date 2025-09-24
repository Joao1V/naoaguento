'use client';

import { useParams } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { AppWrapper } from '@/feature/panel/layout';
import { MenuOptions } from '@/feature/panel/layout/menu/menu-options';
import { useOrganizationPaginate } from '@/services/organization';
import { useMonitoredCompanyPaginate } from '@/services/organization/monitored-company';

export function LayoutProvider({
   children,
   initialData,
}: {
   children: ReactNode;
   initialData: {
      organization: any;
      monitoredCompany: any;
   };
}) {
   const params = useParams();

   useMonitoredCompanyPaginate({
      serverData: initialData.monitoredCompany,
   });

   useOrganizationPaginate({
      serverData: initialData.organization,
   });

   return (
      <AppWrapper>
         {params.monitored_company_identifier && (
            <div className="col-sm-12 mb-5 mb-xl-10">
               <MenuOptions />
            </div>
         )}

         {children}
      </AppWrapper>
   );
}
