'use client';

import { useQuery } from '@tanstack/react-query';

import { getDevices } from '@/lib/api/devices';
import { queryKeys } from '@/lib/query/query-keys';

export function useDevices() {
  return useQuery({
    queryKey: queryKeys.devices.list(),
    queryFn: getDevices,
  });
}
