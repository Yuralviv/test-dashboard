'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateDeviceBatteryType } from '@/lib/api/devices';
import { queryKeys } from '@/lib/query/query-keys';
import type { DeviceBatteryType } from '@/types/device';

interface UpdateDeviceBatteryTypeVariables {
  batteryType: DeviceBatteryType;
  imei: string;
}

export function useUpdateDeviceBatteryType() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ imei, batteryType }: UpdateDeviceBatteryTypeVariables) =>
      updateDeviceBatteryType(imei, batteryType),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.devices.all });
    },
  });
}
