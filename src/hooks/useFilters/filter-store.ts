'use client';

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface FilterActions {
   setFilter: (id: string, label: string, value: any) => void;
   setInitialFilter: (id: string, filters: any) => void;
   updateFilters: (id: string, newFilters: any) => void;
   hasFilter: (id: string) => boolean;
   removeFilter: (id: string, label: string | string[]) => void;
   clearFilters: (id: string) => void;
   reset: () => void;
}

interface FilterState {
   filtersCache: Record<string, any>;
   initialData: Record<string, any>;
   actions: FilterActions;
}

const filterStore = create<FilterState>()(
   immer((set, get, store) => ({
      filtersCache: {},
      initialData: {},
      actions: {
         hasFilter: (id) => !!get().filtersCache[id],

         setInitialFilter: (id, filters) => {
            set((state) => {
               if (!state.filtersCache[id]) {
                  state.filtersCache[id] = { ...filters };
                  state.initialData[id] = { ...filters };
               }
            });
         },

         setFilter: (id, label, value) => {
            set((state) => {
               if (!state.filtersCache[id]) {
                  state.filtersCache[id] = {};
               }
               state.filtersCache[id][label] = value;
            });
         },

         updateFilters: (id, newFilters) => {
            set((state) => {
               if (!state.filtersCache[id]) {
                  state.filtersCache[id] = {};
               }
               Object.assign(state.filtersCache[id], newFilters);
            });
         },

         removeFilter: (id, label) => {
            set((state) => {
               if (state.filtersCache[id]) {
                  if (Array.isArray(label)) {
                     // Remove múltiplos labels
                     label.forEach((singleLabel) => {
                        if (state.filtersCache[id][singleLabel]) {
                           delete state.filtersCache[id][singleLabel];
                        }
                     });
                  } else {
                     // Remove um único label
                     if (state.filtersCache[id][label]) {
                        delete state.filtersCache[id][label];
                     }
                  }
               }
            });
         },

         clearFilters: (id) => {
            set((state) => {
               const initialData = state.initialData[id];
               if (initialData) {
                  state.filtersCache[id] = { ...initialData };
               } else {
                  delete state.filtersCache[id];
               }
            });
         },
         reset: () => {
            set(store.getInitialState());
         },
      },
   })),
);

export { filterStore };
