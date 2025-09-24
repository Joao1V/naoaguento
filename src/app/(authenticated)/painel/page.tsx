import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { OrganizationService } from '@/services/organization';
import { MonitoredCompanyService } from '@/services/organization/monitored-company';
import { COOKIE_NAME_LAST_MONITORED_COMPANY } from '@/app/api/helpers/constants';

export default async function Page() {
   const cookieStore = await cookies();
   const lastId = cookieStore.get(COOKIE_NAME_LAST_MONITORED_COMPANY)?.value;

   if (lastId) {
      redirect(`/painel/${lastId}/dashboard`);
   }

   // No cookie, decide based on API data
   try {
      const [org, monitoredCompany] = await Promise.all([
         OrganizationService.get(),
         MonitoredCompanyService.get(),
      ]);

      const hasOrg = (org?.data?.length || 0) > 0;
      const hasCompany = (monitoredCompany?.data?.length || 0) > 0;

      if (!hasOrg) redirect('/painel/criar/organizacao');
      if (!hasCompany) redirect('/painel/criar/empresa');

      const identifier = monitoredCompany?.data?.[0]?.identifier;
      if (identifier) redirect(`/painel/${identifier}/dashboard`);
   } catch (e) {
      // ignore and fallthrough
   }

   // Fallback — stay in painel (could render info)
   redirect('/painel/criar/organizacao');
}
