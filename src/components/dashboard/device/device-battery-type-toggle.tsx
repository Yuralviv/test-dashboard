'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';

import { useUpdateDeviceBatteryType } from '@/hooks/queries/use-update-device-battery-type';
import { useUser } from '@/hooks/use-user';
import { formatBatteryType, normalizeDeviceBatteryType } from '@/lib/device-formatters';
import { isAdmin } from '@/lib/roles';
import type { Device, DeviceBatteryType } from '@/types/device';

export interface DeviceBatteryTypeToggleProps {
  device: Device;
  onUpdated?: (device: Device) => void;
}

export function DeviceBatteryTypeToggle({
  device,
  onUpdated,
}: DeviceBatteryTypeToggleProps): React.JSX.Element {
  const { mutate, isPending, error, reset } = useUpdateDeviceBatteryType();
  const { user } = useUser();
  const canEdit = isAdmin(user?.role);
  const deviceType = normalizeDeviceBatteryType(device.batteryType) ?? '26';
  const pendingType = normalizeDeviceBatteryType(device.pendingBatteryType);
  const [requestedType, setRequestedType] = React.useState<DeviceBatteryType | null>(null);

  React.useEffect(() => {
    setRequestedType(null);
  }, [device.imei]);

  React.useEffect(() => {
    if (requestedType && deviceType === requestedType) {
      setRequestedType(null);
    }
  }, [deviceType, requestedType]);

  const effectiveType = requestedType ?? deviceType;
  const hasPendingChange = pendingType !== null && pendingType !== deviceType;

  const handleToggle = (checked: boolean): void => {
    const nextType: DeviceBatteryType = checked ? '28' : '26';

    if (!canEdit || nextType === effectiveType) {
      return;
    }

    reset();
    setRequestedType(nextType);
    mutate(
      { imei: device.imei, batteryType: nextType },
      {
        onSuccess: (updatedDevice) => {
          onUpdated?.(updatedDevice);
        },
        onError: () => {
          setRequestedType(null);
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
          disabled={isPending || !canEdit}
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
        Device: {formatBatteryType(device.batteryType)}
        {hasPendingChange ? ` · Pending: ${formatBatteryType(pendingType)}` : null}
      </Typography>
      {error ? (
        <Alert severity="error" sx={{ py: 0 }}>
          {error instanceof Error ? error.message : 'Failed to update battery type'}
        </Alert>
      ) : null}
    </Stack>
  );
}
