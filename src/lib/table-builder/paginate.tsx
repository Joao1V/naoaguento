'use client';

import type { PaginatedData } from 'api';
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';
import ReactPaginate from 'react-paginate';
import { useFilters } from '@/hooks/useFilters';
import type { FilterKey } from '@/hooks/useFilters/filterTree.gen';

const Select = dynamic(() => import('react-select'), { ssr: false });

type PaginateProps<T> = {
   data: PaginatedData<T> | undefined;
   filterKey: FilterKey;
   onChange?: (value: any) => void;
   hiddenPerPage?: boolean;
};

export const Paginate = <T,>(props: PaginateProps<T>) => {
   const { data, hiddenPerPage = false } = props;
   const filters = useFilters(props.filterKey);

   const { current_page, last_page, total, per_page } = data ?? {};

   const options = useMemo(
      () => [
         {
            label: '10',
            value: 10,
         },
         {
            label: '15',
            value: 15,
         },
         {
            label: '20',
            value: 20,
         },
         {
            label: '25',
            value: 25,
         },
         {
            label: '50',
            value: 50,
         },
      ],
      [],
   );

   const handleChange = (label: 'page' | 'limit', value: number) => {
      filters.set(label, value);
   };

   console.log(filters);
   // @ts-ignore
   if (data?.data?.length === 0) return <></>;
   // @ts-ignore
   if (data?.data?.length > 0)
      return (
         <div>
            <div
               className={`${hiddenPerPage ? 'da-flex' : 'd-flex'} flex-wrap  justify-content-between pb-3`}
            >
               {!hiddenPerPage ? (
                  <div className={'d-flex flex-center gap-1 gap-md-2'}>
                     <span className={'per-page-label'}>Itens por página:</span>
                     <Select
                        options={options}
                        styles={{
                           container: (base) => ({ ...base, minWidth: 70 }),
                        }}
                        value={
                           options.find((option) => option.value === filters.data?.limit) ||
                           options[0]
                        }
                        defaultValue={options[0]}
                        isSearchable={false}
                        menuPlacement={'auto'}
                        className={'react-select-styled react-select-sm'}
                        classNamePrefix="react-select"
                        onChange={(e: any) => handleChange('limit', e ? e.value : 1)}
                     />
                  </div>
               ) : (
                  <div></div>
               )}

               <ReactPaginate
                  pageCount={last_page || 1}
                  className={'pagination'}
                  forcePage={data?.current_page ? data?.current_page - 1 : 0}
                  previousClassName={'page-item previous'}
                  previousLinkClassName={'page-link'}
                  nextClassName={'page-item next'}
                  nextLinkClassName={'page-link'}
                  pageClassName={'page-item'}
                  breakClassName={'page-item'}
                  breakLinkClassName={'page-link'}
                  pageLinkClassName={'page-link'}
                  activeClassName={'active'}
                  previousLabel={<i className="fa fa-chevron-left" />}
                  nextLabel={<i className="fa fa-chevron-right" />}
                  onPageChange={({ selected }) => handleChange('page', selected + 1)}
               />
            </div>

            <div>
               <span className={'quantity-label'}>
                  Página {current_page || ''} a {last_page || ''} - Quantidade: {total || ''}
               </span>
            </div>
         </div>
      );
};
