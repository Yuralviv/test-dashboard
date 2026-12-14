'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateStaffUser } from '@/lib/api/admins';
import { queryKeys } from '@/lib/query/query-keys';
import type { UpdateStaffUserPayload } from '@/types/admin';

interface UpdateStaffUserVariables extends UpdateStaffUserPayload {
  id: string;
}

export function useUpdateStaffUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...payload }: UpdateStaffUserVariables) => updateStaffUser(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.admins.all });
    },
  });
}
