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
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';

import { DeviceMessagesPanel } from '@/components/dashboard/device/device-messages-panel';
import { DeviceInfoDetails } from '@/components/dashboard/device/device-info-details';
import { MAP_BASE_LAYERS, type MapBaseLayer } from '@/components/dashboard/maps/map-constants';
import { useUser } from '@/hooks/use-user';
import { getValidGeoPoints } from '@/lib/device-geo';
import { isAdmin } from '@/lib/roles';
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
  const { user } = useUser();
  const canSwitchLayer = isAdmin(user?.role);
  const [baseLayer, setBaseLayer] = React.useState<MapBaseLayer>('road');

  React.useEffect(() => {
    setBaseLayer('road');
  }, [device?.id]);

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
          <Divider />
          <DeviceMessagesPanel device={device} />

          {showLocation ? (
            <>
              <Divider />
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1">Location</Typography>
                  {showMap && canSwitchLayer ? (
                    <ToggleButtonGroup
                      aria-label="Map style"
                      exclusive
                      onChange={(_event, value: MapBaseLayer | null) => {
                        if (value !== null) {
                          setBaseLayer(value);
                        }
                      }}
                      size="small"
                      value={baseLayer}
                      sx={{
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
                {showMap ? (
                  <DeviceLocationMap baseLayer={baseLayer} deviceId={device.id} points={track} />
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