'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createDeviceMessage, deleteDeviceMessage, getDeviceMessages } from '@/lib/api/devices';
import { queryKeys } from '@/lib/query/query-keys';

export function useDeviceMessages(imei: string | undefined) {
  return useQuery({
    queryKey: queryKeys.devices.messages(imei ?? ''),
    queryFn: () => getDeviceMessages(imei ?? ''),
    enabled: Boolean(imei),
  });
}

export function useSendDeviceMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ imei, text }: { imei: string; text: string }) => createDeviceMessage(imei, text),
    onSuccess: async (_message, variables) => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.devices.messages(variables.imei),
      });
    },
  });
}

export function useDeleteDeviceMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ imei, messageId }: { imei: string; messageId: number }) => deleteDeviceMessage(imei, messageId),
    onSuccess: async (_result, variables) => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.devices.messages(variables.imei),
      });
    },
  });
}
