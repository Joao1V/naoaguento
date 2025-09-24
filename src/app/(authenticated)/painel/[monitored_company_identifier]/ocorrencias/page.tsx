'use client';

import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { LatestOccurrencesList } from '@/app/(authenticated)/painel/[monitored_company_identifier]/ocorrencias/latest-occurrences-list';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/card';
import { useFilters } from '@/hooks/useFilters';
import { useCameraPaginate } from '@/services/cameras/queries';

export default function Page() {
   const params = useParams();
   const { data: cameraPaginate, isError } = useCameraPaginate();
   const filters = useFilters('camera_paginate');

   const cameraOptions = useMemo(() => {
      if (!cameraPaginate) return [];
      return (
         cameraPaginate?.data
            ?.filter((camera) => camera.active)
            ?.map((camera) => ({
               value: camera.identifier,
               label: camera.title,
            })) || []
      );
   }, [cameraPaginate]);

   if (isError) return <div>Erro ao carregar dados</div>;

   if (cameraPaginate)
      return (
         <Card>
            <CardHeader>
               <CardTitle>Últimas ocorrências</CardTitle>
            </CardHeader>
            <CardBody>
               <div className={'d-flex justify-content-end gap-2'}>
                  <div>
                     <label htmlFor="" className={'me-2 form-label'}>
                        Cameras ativas:
                     </label>
                     <select
                        className="mb-4 z-2 form-control"
                        onChange={(e) => {
                           const camera = cameraOptions.find((opt) => opt.value === e.target.value);
                           console.log(camera);
                           if (camera) {
                              filters.set('search_camera_identifier', camera.value);
                           } else {
                              filters.removeFilter('search_camera_identifier');
                           }
                        }}
                     >
                        <option value="">Selecione uma câmera...</option>
                        {cameraOptions?.map((camera) => (
                           <option key={camera.value} value={camera.value}>
                              {camera.label}
                           </option>
                        ))}
                     </select>
                  </div>
                  <div>
                     <label htmlFor="" className={'form-label me-2'}>
                        Data inicial:
                     </label>
                     <input
                        type={'date'}
                        className={'form-control'}
                        max={new Date().toISOString().split('T')[0]}
                        defaultValue={new Date().toISOString().split('T')[0]}
                        onChange={(e) => {
                           filters.set('search_start_date', e.target.value);
                        }}
                     />
                  </div>
               </div>
               <LatestOccurrencesList
                  companyIdentifier={params.monitored_company_identifier as string}
               />
            </CardBody>
         </Card>
      );
}
