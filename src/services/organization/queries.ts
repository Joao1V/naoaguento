'use client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import { type OrganizationPaginated, OrganizationService } from '@/services/organization/api';
import { QUERY_KEYS } from '@/services/query-keys';
import type { QueryOptions } from '@/services/shared-types';

export function useOrganizationPaginate(options: QueryOptions<any>) {
   return useQuery({
      queryKey: [QUERY_KEYS.ORGANIZATION_PAGINATE],
      queryFn: OrganizationService.get,
      initialData: options?.serverData || undefined,
   });
}

export function useOrganization() {
   const queryClient = useQueryClient();

   const data = queryClient.getQueryData<OrganizationPaginated>([QUERY_KEYS.ORGANIZATION_PAGINATE]);

   const memoized = useMemo(() => {
      if (!data) return undefined;

      return data.data[0];
   }, [data]);

   return {
      data: memoized,
   };
}
