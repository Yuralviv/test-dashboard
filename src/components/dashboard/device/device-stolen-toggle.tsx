'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';

import { useUpdateDeviceStolenStatus } from '@/hooks/queries/use-update-device-stolen-status';
import { useUser } from '@/hooks/use-user';
import { isAdmin } from '@/lib/roles';
import type { Device } from '@/types/device';

export interface DeviceStolenToggleProps {
  device: Device;
  onUpdated?: (device: Device) => void;
}

export function DeviceStolenToggle({ device, onUpdated }: DeviceStolenToggleProps): React.JSX.Element {
  const { mutate, isPending, error, reset } = useUpdateDeviceStolenStatus();
  const { user } = useUser();
  const canEdit = isAdmin(user?.role);
  const isStolen = device.isStolen ?? false;

  const handleToggle = (checked: boolean): void => {
    if (!canEdit || checked === isStolen) {
      return;
    }

    reset();
    mutate(
      { imei: device.imei, isStolen: checked },
      {
        onSuccess: (status) => {
          onUpdated?.({ ...device, isStolen: status.isStolen });
        },
      }
    );
  };

  return (
    <Stack spacing={1}>
      <Typography color="text.secondary" variant="caption">
        Stolen lock
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <FormControlLabel
          control={
            <Switch
              checked={isStolen}
              color="error"
              disabled={isPending || !canEdit}
              onChange={(event) => {
                handleToggle(event.target.checked);
              }}
            />
          }
          disabled={isPending || !canEdit}
          label={isStolen ? 'Marked as stolen' : 'Not stolen'}
          sx={{ ml: 0 }}
        />
        {isPending ? <CircularProgress size={16} /> : null}
      </Stack>
      {error ? (
        <Alert severity="error" sx={{ py: 0 }}>
          {error instanceof Error ? error.message : 'Failed to update stolen status'}
        </Alert>
      ) : null}
    </Stack>
  );
}
