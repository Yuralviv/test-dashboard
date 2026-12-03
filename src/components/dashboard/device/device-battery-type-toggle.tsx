'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';

import { useUpdateDeviceBatteryType } from '@/hooks/queries/use-update-device-battery-type';
import { formatBatteryType, isDeviceBatteryType } from '@/lib/device-formatters';
import type { Device, DeviceBatteryType } from '@/types/device';

export interface DeviceBatteryTypeToggleProps {
  device: Device;
  onUpdated?: (device: Device) => void;
}

function resolveEffectiveBatteryType(device: Device): DeviceBatteryType {
  if (isDeviceBatteryType(device.pendingBatteryType)) {
    return device.pendingBatteryType;
  }

  if (isDeviceBatteryType(device.batteryType)) {
    return device.batteryType;
  }

  return '26';
}

export function DeviceBatteryTypeToggle({
  device,
  onUpdated,
}: DeviceBatteryTypeToggleProps): React.JSX.Element {
  const { mutate, isPending, error, reset } = useUpdateDeviceBatteryType();
  const effectiveType = resolveEffectiveBatteryType(device);
  const hasPendingChange =
    isDeviceBatteryType(device.pendingBatteryType) && device.pendingBatteryType !== device.batteryType;

  const handleToggle = (checked: boolean): void => {
    const nextType: DeviceBatteryType = checked ? '28' : '26';

    if (nextType === effectiveType) {
      return;
    }

    reset();
    mutate(
      { imei: device.imei, batteryType: nextType },
      {
        onSuccess: (updatedDevice) => {
          onUpdated?.(updatedDevice);
        },
      }
    );
  };

  return (
    <Stack spacing={1}>
      <Typography color="text.secondary" variant="caption">
        Battery type
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography color={effectiveType === '26' ? 'text.primary' : 'text.secondary'} variant="body2">
          26V
        </Typography>
        <Switch
          checked={effectiveType === '28'}
          disabled={isPending}
          inputProps={{ 'aria-label': 'Toggle battery type between 26V and 28V' }}
          onChange={(event) => {
            handleToggle(event.target.checked);
          }}
        />
        <Typography color={effectiveType === '28' ? 'text.primary' : 'text.secondary'} variant="body2">
          28V
        </Typography>
        {isPending ? <CircularProgress size={16} /> : null}
      </Stack>
      <Typography color="text.secondary" variant="caption">
        Current: {formatBatteryType(device.batteryType)}
        {hasPendingChange ? ` · Pending: ${formatBatteryType(device.pendingBatteryType)}` : null}
      </Typography>
      {error ? (
        <Alert severity="error" sx={{ py: 0 }}>
          {error instanceof Error ? error.message : 'Failed to update battery type'}
        </Alert>
      ) : null}
    </Stack>
  );
}
