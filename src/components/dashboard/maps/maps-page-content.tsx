'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';

import { DASHBOARD_MAP_HEIGHT_PX, MAP_BASE_LAYERS, type MapBaseLayer } from '@/components/dashboard/maps/map-constants';
import { DeviceDetailsModal } from '@/components/dashboard/device/device-details-modal';
import { useDevices } from '@/hooks/queries/use-devices';
import { useUser } from '@/hooks/use-user';
import { hasValidGeo } from '@/lib/device-geo';
import { isAdmin } from '@/lib/roles';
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
  const { user } = useUser();
  const canOpenDevice = isAdmin(user?.role);
  const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);
  const [baseLayer, setBaseLayer] = React.useState<MapBaseLayer>('road');

  const mappableDevices = React.useMemo(
    () => devices.filter((device) => hasValidGeo(device.geo)),
    [devices]
  );

  const handleBaseLayerChange = (_event: React.MouseEvent<HTMLElement>, value: MapBaseLayer | null): void => {
    if (value !== null) {
      setBaseLayer(value);
    }
  };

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
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
      >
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

        {mappableDevices.length > 0 ? (
          <ToggleButtonGroup
            aria-label="Map style"
            exclusive
            onChange={handleBaseLayerChange}
            size="small"
            value={baseLayer}
            sx={{
              bgcolor: 'background.paper',
              '& .MuiToggleButton-root': {
                px: 2,
                textTransform: 'none',
              },
            }}
          >
            {(Object.keys(MAP_BASE_LAYERS) as MapBaseLayer[]).map((layer) => (
              <ToggleButton key={layer} value={layer}>
                {MAP_BASE_LAYERS[layer].label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        ) : null}
      </Stack>

      {mappableDevices.length === 0 ? (
        <Card sx={{ p: 3 }}>
          <Typography color="text.secondary" variant="body2">
            No devices with location data to display on the map.
          </Typography>
        </Card>
      ) : (
        <DevicesMap
          baseLayer={baseLayer}
          devices={mappableDevices}
          onDeviceSelect={canOpenDevice ? setSelectedDevice : undefined}
          selectedDeviceId={canOpenDevice ? selectedDevice?.id : null}
        />
      )}

      {canOpenDevice ? (
        <DeviceDetailsModal
          device={selectedDevice}
          onClose={() => {
            setSelectedDevice(null);
          }}
          onDeviceUpdated={setSelectedDevice}
          open={selectedDevice !== null}
          showLocation={false}
        />
      ) : null}
    </Stack>
  );
}
