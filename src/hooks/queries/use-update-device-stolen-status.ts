'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateDeviceStolenStatus } from '@/lib/api/devices';
import { queryKeys } from '@/lib/query/query-keys';

interface UpdateDeviceStolenStatusVariables {
  imei: string;
  isStolen: boolean;
}

export function useUpdateDeviceStolenStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ imei, isStolen }: UpdateDeviceStolenStatusVariables) =>
      updateDeviceStolenStatus(imei, isStolen),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.devices.all });
    },
  });
}
