import { useQuery } from '@tanstack/react-query';

import { getAdmins } from '@/lib/api/admins';
import { queryKeys } from '@/lib/query/query-keys';

export function useAdmins(enabled = true) {
  return useQuery({
    queryKey: queryKeys.admins.list(),
    queryFn: async () => {
      const response = await getAdmins();
      return response.admins;
    },
    enabled,
  });
}
