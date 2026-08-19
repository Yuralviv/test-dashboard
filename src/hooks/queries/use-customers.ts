'use client';

import { useQuery } from '@tanstack/react-query';

import { getCustomers, searchCustomers } from '@/lib/api/customers';
import { queryKeys } from '@/lib/query/query-keys';

export function useCustomersList(page: number, limit: number) {
  return useQuery({
    queryKey: queryKeys.customers.list(page, limit),
    queryFn: () => getCustomers({ page, limit }),
  });
}

export function useCustomerSearch(query: string, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.customers.search(query),
    queryFn: () => searchCustomers(query),
    enabled: enabled && query.length > 0,
  });
}
