'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DeviceDetailsModal } from '@/components/dashboard/device/device-details-modal';
import { DevicesFilters } from '@/components/dashboard/device/devices-filters';
import { DevicesTable } from '@/components/dashboard/device/devices-table';
import { useDevices } from '@/hooks/queries/use-devices';
import { filterDevices, paginateDevices } from '@/lib/device-filters';
import { hasValidGeo } from '@/lib/device-geo';
import { useDevicesStore } from '@/stores/devices-store';
import type { Device } from '@/types/device';

export function DevicesPageContent(): React.JSX.Element {
  const { data: devices = [], isLoading, isError, error, refetch, isFetching } = useDevices();
  const search = useDevicesStore((state) => state.search);
  const page = useDevicesStore((state) => state.page);
  const rowsPerPage = useDevicesStore((state) => state.rowsPerPage);
  const setPage = useDevicesStore((state) => state.setPage);
  const setRowsPerPage = useDevicesStore((state) => state.setRowsPerPage);
  const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);

  const filteredDevices = React.useMemo(() => filterDevices(devices, search), [devices, search]);
  const stolenCount = filteredDevices.filter((device) => device.isStolen).length;
  const locatedCount = filteredDevices.filter((device) => hasValidGeo(device.geo)).length;
  const paginatedDevices = React.useMemo(
    () => paginateDevices(filteredDevices, page, rowsPerPage),
    [filteredDevices, page, rowsPerPage]
  );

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
      <Stack direction="row" spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Stack spacing={1}>
          <Typography variant="h4">Devices</Typography>
          <Typography color="text.secondary" variant="body2">
            Every trolley in the fleet, with status, build, and last update.
          </Typography>
          <Typography color="text.secondary" variant="body2">
            {filteredDevices.length} in the fleet
            {stolenCount > 0 ? ` · ${stolenCount} stolen` : ''}
            {locatedCount > 0 ? ` · ${locatedCount} with a location` : ''}
            {isFetching ? ' · Updating…' : ''}
          </Typography>
        </Stack>
      </Stack>
      <DevicesFilters />
      <DevicesTable
        count={filteredDevices.length}
        onDetailsClick={setSelectedDevice}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
        page={page}
        rows={paginatedDevices}
        rowsPerPage={rowsPerPage}
      />
      <DeviceDetailsModal
        device={selectedDevice}
        onClose={() => {
          setSelectedDevice(null);
        }}
        onDeviceUpdated={setSelectedDevice}
        open={selectedDevice !== null}
      />
    </Stack>
  );
}
