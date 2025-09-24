import { useQuery } from '@tanstack/react-query';
import moment from 'moment/moment';
import { useFilters } from '@/hooks/useFilters';
import { OccurrenceService } from '@/services/occurrences/api';
import { QUERY_KEYS } from '@/services/query-keys';
import type { QueryOptions } from '@/services/shared-types';

type Options = QueryOptions<any> & {
   identifier: string;
};

export function useLatestOccurrences(options: Options) {
   const { identifier } = options || {};
   const filters = useFilters('camera_paginate', {
      page: 1,
      limit: 10,
      search_suspected_infraction: 1,
      search_start_date: moment().format('YYYY-MM-DD'),
   });

   return useQuery({
      queryKey: [QUERY_KEYS.LATEST_OCCURRENCE_PAGINATE(identifier), filters.data],
      queryFn: () => {
         console.log(filters.data);
         return OccurrenceService.get(identifier, filters.data);
      },
   });
}
