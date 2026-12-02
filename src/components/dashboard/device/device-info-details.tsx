'use client';

import * as React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

import { formatOptionalPercent, formatOptionalString } from '@/lib/device-formatters';
import type { Device } from '@/types/device';

export interface DeviceInfoDetailsProps {
  device: Device;
}

export function DeviceInfoDetails({ device }: DeviceInfoDetailsProps): React.JSX.Element {
  return (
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