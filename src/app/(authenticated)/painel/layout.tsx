import type { ReactNode } from 'react';
import { LayoutProvider } from '@/app/(authenticated)/painel/_layout-provider';
import { OrganizationService } from '@/services/organization';
import { MonitoredCompanyService } from '@/services/organization/monitored-company';

export default async function Layout(props: { children: ReactNode }) {
   try {
      const { children } = props;
      const [organization, monitoredCompany] = await Promise.all([
         OrganizationService.get(),
         MonitoredCompanyService.get(),
      ]);
      return (
         <LayoutProvider
            initialData={{
               organization,
               monitoredCompany,
            }}
         >
            {children}
         </LayoutProvider>
      );
   } catch (e) {
      throw e;
   }
}
