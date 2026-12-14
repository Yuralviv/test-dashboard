'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createStaffUser } from '@/lib/api/admins';
import { queryKeys } from '@/lib/query/query-keys';

export function useCreateStaffUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createStaffUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.admins.all });
    },
  });
}
