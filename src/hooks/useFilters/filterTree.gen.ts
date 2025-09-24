import type { FILTERS_KEY } from '@/hooks/useFilters/keys.ts';

export interface FiltersDefault {
   page: number;
   limit: number;
   order_type?: 'ASC' | 'DESC' | '';
   order_field?: 'created_at';
   order_by?: string;
}

export interface FilterPayloadMap {
   [FILTERS_KEY.CAMERA_PAGINATE]: FiltersDefault & {
      search_suspected_infraction: 1;
      search_start_date: string;
      search_camera_identifier: string;
   };
}

export type FilterKey = keyof FilterPayloadMap;
