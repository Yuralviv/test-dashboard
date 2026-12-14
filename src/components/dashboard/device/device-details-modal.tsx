'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';

import { DeviceInfoDetails } from '@/components/dashboard/device/device-info-details';
import { getValidGeoPoints } from '@/lib/device-geo';
import type { Device } from '@/types/device';

const DeviceLocationMap = dynamic(
  async () => {
    const locationMapModule = await import('@/components/dashboard/device/device-location-map');
    return locationMapModule.DeviceLocationMap;
  },
  {
    ssr: false,
    loading: () => <Box sx={{ bgcolor: 'var(--mui-palette-action-hover)', borderRadius: 1, height: 280 }} />,
  }
);

export interface DeviceDetailsModalProps {
  device: Device | null;
  onClose: () => void;
  onDeviceUpdated?: (device: Device) => void;
  open: boolean;
  showLocation?: boolean;
}

export function DeviceDetailsModal({
  device,
  onClose,
  onDeviceUpdated,
  open,
  showLocation = true,
}: DeviceDetailsModalProps): React.JSX.Element {
  if (!device) {
    return <></>;
  }

  const track = getValidGeoPoints(device.geo);
  const showMap = showLocation && track.length > 0;

  return (
    <Dialog fullWidth maxWidth="md" onClose={onClose} open={open}>
      <DialogTitle sx={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', pr: 1 }}>
        <Stack spacing={0.5}>
          <Typography variant="h6">Device details</Typography>
          <Typography color="text.secondary" variant="body2">
            {device.deviceModel} · {device.imei}
          </Typography>
        </Stack>
        <IconButton aria-label="Close" onClick={onClose}>
          <XIcon fontSize="var(--icon-fontSize-md)" />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3}>
          <DeviceInfoDetails device={device} onDeviceUpdated={onDeviceUpdated} />

          {showLocation ? (
            <>
              <Divider />
              <Stack spacing={1.5}>
                <Typography variant="subtitle1">Location</Typography>
                {showMap ? (
                  <DeviceLocationMap deviceId={device.id} points={track} />
                ) : (
                  <Typography color="text.secondary" variant="body2">
                    Location is not available for this device.
                  </Typography>
                )}
              </Stack>
            </>
          ) : null}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}