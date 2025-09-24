import type { FilterKey, FilterPayloadMap } from '@/hooks/useFilters/filterTree.gen.ts';

export type GetFilterPayload<T extends FilterKey> = FilterPayloadMap[T];

export type Label<T extends FilterKey> = Extract<keyof GetFilterPayload<T>, string>;

export type PartialValue<T extends FilterKey> = Partial<GetFilterPayload<T>>;

export type SetFilterFn<TKey extends FilterKey> = {
   <K extends Label<TKey>>(label: K, value: GetFilterPayload<TKey>[K]): void;
   (filters: PartialValue<TKey>): void;
};

export type FiltersReturn<TKey extends FilterKey> = {
   data: GetFilterPayload<TKey> | undefined;
   add: <K extends Label<TKey>>(label: K, value: GetFilterPayload<TKey>[K]) => void;
   set: SetFilterFn<TKey>;
   removeFilter: (label: Label<TKey> | Label<TKey>[]) => void;
   clearFilters: () => void;
};

export type { FilterKey, FilterPayloadMap };
