'use client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { QUERY_KEYS } from '@/services/query-keys';
import type { QueryOptions } from '@/services/shared-types';
import { type MonitoredCompanyPaginated, MonitoredCompanyService } from './api';

export function useMonitoredCompanyPaginate(options: QueryOptions<any>) {
   return useQuery({
      queryKey: [QUERY_KEYS.MONITORED_COMPANY_PAGINATE],
      queryFn: MonitoredCompanyService.get,
      initialData: options?.serverData || undefined,
   });
}

export function useMonitoredCompany() {
   const queryClient = useQueryClient();
   const params = useParams();

   const data = queryClient.getQueryData<MonitoredCompanyPaginated>([
      QUERY_KEYS.MONITORED_COMPANY_PAGINATE,
   ]);

   const memoized = useMemo(() => {
      if (!data) return undefined;

      return data.data.find(
         (company) => company.identifier === params.monitored_company_identifier,
      );
   }, [data, params.monitored_company_identifier]);

   return {
      data: memoized,
   };
}
