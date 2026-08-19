'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { HighlightText } from '@/components/dashboard/customer/highlight-text';
import { formatOptionalPercent } from '@/lib/device-formatters';
import type { Device } from '@/types/device';

const DEFAULT_ROWS_PER_PAGE = 5;

interface CustomerDevicesTableProps {
  devices: Device[];
  onDetailsClick: (device: Device) => void;
  searchQuery: string;
}

export function CustomerDevicesTable({
  devices,
  onDetailsClick,
  searchQuery,
}: CustomerDevicesTableProps): React.JSX.Element {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(DEFAULT_ROWS_PER_PAGE);

  React.useEffect(() => {
    setPage(0);
  }, [devices, searchQuery]);

  if (devices.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }} variant="body2">
        No devices
      </Typography>
    );
  }

  const paginatedDevices = devices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const showPagination = devices.length > DEFAULT_ROWS_PER_PAGE;

  return (
    <Box>
      <Box sx={{ overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 640 }}>
          <TableHead>
            <TableRow>
              <TableCell>ICCID</TableCell>
              <TableCell>IMEI</TableCell>
              <TableCell>Model</TableCell>
              <TableCell>Battery</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedDevices.map((device) => (
              <TableRow hover key={device.id}>
                <TableCell>
                  <HighlightText query={searchQuery} text={device.iccid} />
                </TableCell>
                <TableCell>
                  <HighlightText query={searchQuery} text={device.imei} />
                </TableCell>
                <TableCell>{device.deviceModel}</TableCell>
                <TableCell>{formatOptionalPercent(device.batteryState?.level)}</TableCell>
                <TableCell align="right">
                  <Button
                    onClick={() => {
                      onDetailsClick(device);
                    }}
                    size="small"
                    variant="outlined"
                  >
                    Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>

      {showPagination ? (
        <>
          <Divider />
          <TablePagination
            component="div"
            count={devices.length}
            labelRowsPerPage="Devices per page"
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
