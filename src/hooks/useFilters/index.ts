'use client';

import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { filterStore as store } from '@/hooks/useFilters/filter-store';
import type {
   FilterKey,
   FiltersReturn,
   GetFilterPayload,
   Label,
   PartialValue,
   SetFilterFn,
} from '@/hooks/useFilters/types.ts';

function useFilters<TFilters extends FilterKey>(
   id: TFilters,
   initialValue?: PartialValue<TFilters>,
): FiltersReturn<TFilters> {
   const state = store(useShallow((state) => state.filtersCache)) ?? initialValue;
   const actions = store(useShallow((state) => state.actions));

   useEffect(() => {
      const hasNoFilters = !state?.[id] || Object.keys((state as any)?.[id] || {}).length === 0;
      if (initialValue && hasNoFilters) {
         actions.setInitialFilter(id, initialValue);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [id, actions, state?.[id], JSON.stringify(initialValue)]);

   const add: FiltersReturn<TFilters>['add'] = (label, value) => {
      actions.setFilter(id, label, value);
   };

   function setFilterFn<K extends Label<TFilters>>(
      label: K,
      value: GetFilterPayload<TFilters>[K],
   ): void;
   function setFilterFn(filters: PartialValue<TFilters>): void;

   function setFilterFn<K extends Label<TFilters>>(
      labelOrFilters: PartialValue<TFilters> | K,
      value?: GetFilterPayload<TFilters>[K],
   ): void {
      if (typeof labelOrFilters === 'object' && labelOrFilters !== null) {
         actions.updateFilters(id, labelOrFilters);
      } else {
         actions.setFilter(id, labelOrFilters, value as GetFilterPayload<TFilters>[K]);
      }
   }

   const removeFilterFn: FiltersReturn<TFilters>['removeFilter'] = (label) => {
      if (Array.isArray(label)) {
         actions.removeFilter(
            id,
            label.map((l) => String(l)),
         );
      } else {
         actions.removeFilter(id, String(label));
      }
   };

   return {
      data: state?.[id] || initialValue,
      set: setFilterFn as SetFilterFn<TFilters>,
      add,
      removeFilter: removeFilterFn,
      clearFilters: () => {
         actions.clearFilters(id);
      },
   };
}

export { useFilters };
