'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import dayjs from 'dayjs';

import { formatOptionalPercent, formatOptionalString } from '@/lib/device-formatters';
import { hasValidGeo } from '@/lib/device-geo';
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
  open: boolean;
}

export function DeviceDetailsModal({ device, onClose, open }: DeviceDetailsModalProps): React.JSX.Element {
  if (!device) {
    return <></>;
  }

  const showMap = hasValidGeo(device.geo);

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
          <Grid container spacing={2}>
            <DetailItem label="ICCID" value={device.iccid} />
            <DetailItem label="IMEI" value={device.imei} />
            <DetailItem label="Model" value={device.deviceModel} />
            <DetailItem label="Battery type" value={device.batteryType} />
            <DetailItem label="Build version" value={formatOptionalString(device.firmwareVersion)} />
            <DetailItem label="OS" value={formatOptionalString(device.os)} />
            <DetailItem label="Battery level" value={formatOptionalPercent(device.batteryState?.level)} />
            <DetailItem label="Registered at" value={dayjs(device.createdAt).format('MMM D, YYYY HH:mm')} />
            <DetailItem label="Last updated at" value={dayjs(device.updatedAt).format('MMM D, YYYY HH:mm')} />
          </Grid>

          <Divider />

          <Stack spacing={1.5}>
            <Typography variant="subtitle1">Location</Typography>
            {showMap ? (
              <DeviceLocationMap lat={device.geo.lat} lng={device.geo.lng} />
            ) : (
              <Typography color="text.secondary" variant="body2">
                Location is not available for this device.
              </Typography>
            )}
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

interface DetailItemProps {
  label: string;
  value: string;
}

function DetailItem({ label, value }: DetailItemProps): React.JSX.Element {
  return (
    <Grid size={{ md: 6, xs: 12 }}>
      <Stack spacing={0.5}>
        <Typography color="text.secondary" variant="caption">
          {label}
        </Typography>
        <Typography variant="body2">{value}</Typography>
      </Stack>
    </Grid>
  );
}
