import { useQuery } from '@tanstack/react-query';

import { getSavingsProducts } from '../api/getSavingsProducts';
import type { GetSavingsProductsResponse } from '../model/types';
import { savingsProductsQueryKey } from './queryKeys';

export function useGetSavingsProducts() {
    return useQuery<GetSavingsProductsResponse, Error>({
        queryKey: savingsProductsQueryKey,
        queryFn: getSavingsProducts,
        staleTime: 1000 * 60 * 5,
    });
}
