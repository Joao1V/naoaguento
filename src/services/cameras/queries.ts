'use client';

import { useQuery } from '@tanstack/react-query';
import { CameraService } from '@/services/cameras/api';
import { QUERY_KEYS } from '@/services/query-keys';

export function useCameraPaginate() {
   return useQuery({
      queryKey: [QUERY_KEYS.CAMERA_PAGINATE],
      queryFn: CameraService.get,
   });
}
