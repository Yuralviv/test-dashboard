'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';

import type { Device } from '@/types/device';
import { HighlightText } from '@/components/dashboard/customer/highlight-text';

const DEFAULT_ROWS_PER_PAGE = 5;

interface CustomerDevicesListProps {
  devices: Device[];
  onOpenDevice: (device: Device) => void;
  searchQuery: string;
}

export function CustomerDevicesList({
  devices,
  onOpenDevice,
  searchQuery,
}: CustomerDevicesListProps): React.JSX.Element {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(DEFAULT_ROWS_PER_PAGE);

  React.useEffect(() => {
    setPage(0);
  }, [devices, searchQuery]);

  if (devices.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 2 }} variant="body2">
        No trolleys linked to this account.
      </Typography>
    );
  }

  const paginatedDevices = devices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const showPagination = devices.length > DEFAULT_ROWS_PER_PAGE;

  return (
    <Box>
      <Stack divider={<Divider />} spacing={0}>
        {paginatedDevices.map((device) => (
          <Stack
            direction={{ sm: 'row', xs: 'column' }}
            key={device.id}
            spacing={1}
            sx={{ alignItems: { sm: 'center', xs: 'flex-start' }, justifyContent: 'space-between', py: 1.5 }}
          >
            <Stack spacing={0.25} sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2">{device.deviceModel}</Typography>
              <Typography color="text.secondary" variant="body2">
                ICCID <HighlightText query={searchQuery} text={device.iccid} />
                {' · '}
                IMEI <HighlightText query={searchQuery} text={device.imei} />
              </Typography>
            </Stack>
            <Button
              onClick={() => {
                onOpenDevice(device);
              }}
              size="small"
              sx={{ flexShrink: 0 }}
            >
              Open device
            </Button>
          </Stack>
        ))}
      </Stack>

      {showPagination ? (
        <>
          <Divider />
          <TablePagination
            component="div"
            count={devices.length}
            labelRowsPerPage="Trolleys per page"
            onPageChange={(_, nextPage) => {
              setPage(nextPage);
            }}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setPage(0);
            }}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </>
      ) : null}
    </Box>
  );
}
