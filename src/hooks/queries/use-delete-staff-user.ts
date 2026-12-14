'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteStaffUser } from '@/lib/api/admins';
import { queryKeys } from '@/lib/query/query-keys';

export function useDeleteStaffUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteStaffUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.admins.all });
    },
  });
}
