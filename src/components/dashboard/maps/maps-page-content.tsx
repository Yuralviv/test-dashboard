'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DASHBOARD_MAP_HEIGHT_PX } from '@/components/dashboard/maps/map-constants';
import { DeviceDetailsModal } from '@/components/dashboard/device/device-details-modal';
import { useDevices } from '@/hooks/queries/use-devices';
import { hasValidGeo } from '@/lib/device-geo';
import type { Device } from '@/types/device';

const DevicesMap = dynamic(
  async () => {
    const devicesMapModule = await import('@/components/dashboard/maps/devices-map');
    return devicesMapModule.DevicesMap;
  },
  {
    ssr: false,
    loading: () => (
      <Box
        sx={{
          alignItems: 'center',
          bgcolor: 'var(--mui-palette-action-hover)',
          borderRadius: 1,
          display: 'flex',
          height: DASHBOARD_MAP_HEIGHT_PX,
          justifyContent: 'center',
        }}
      >
        <CircularProgress size={32} />
      </Box>
    ),
  }
);

export function MapsPageContent(): React.JSX.Element {
  const { data: devices = [], isLoading, isError, error, refetch, isFetching } = useDevices();
  const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);

  const mappableDevices = React.useMemo(
    () => devices.filter((device) => hasValidGeo(device.geo)),
  [devices]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert
        action={
          <Button color="inherit" onClick={() => refetch()} size="small">
            Retry
          </Button>
        }
        severity="error"
      >
        {error instanceof Error ? error.message : 'Failed to load devices'}
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4">Maps</Typography>
        <Typography color="text.secondary" variant="body2">
          {mappableDevices.length} device{mappableDevices.length === 1 ? '' : 's'} on the map
          {devices.length > mappableDevices.length
            ? ` · ${devices.length - mappableDevices.length} without location`
            : null}
          {isFetching ? ' · Updating…' : null}
        </Typography>
      </Stack>

      {mappableDevices.length === 0 ? (
        <Card sx={{ p: 3 }}>
          <Typography color="text.secondary" variant="body2">
            No devices with location data to display on the map.
          </Typography>
        </Card>
      ) : (
        <DevicesMap
          devices={mappableDevices}
          onDeviceSelect={setSelectedDevice}
          selectedDeviceId={selectedDevice?.id}
        />
      )}

      <DeviceDetailsModal
        device={selectedDevice}
        onClose={() => {
          setSelectedDevice(null);
        }}
        onDeviceUpdated={setSelectedDevice}
        open={selectedDevice !== null}
        showLocation={false}
      />
    </Stack>
  );
}