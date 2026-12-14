'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

import type { Device } from '@/types/device';
import { formatOptionalString } from '@/lib/device-formatters';

interface DevicesTableProps {
  count: number;
  page: number;
  rows: Device[];
  rowsPerPage: number;
  onDetailsClick: (device: Device) => void;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

export function DevicesTable({
  count,
  onDetailsClick,
  page,
  rows,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: DevicesTableProps): React.JSX.Element {
  return (
    <Card>
      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 880 }}>
          <TableHead>
            <TableRow>
              <TableCell>Model</TableCell>
              <TableCell>Identity</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Build</TableCell>
              <TableCell>Updated</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>
                  <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }} variant="body2">
                    No devices in this fleet view
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow hover key={row.id}>
                  <TableCell sx={{ maxWidth: 280 }}>
                    <Typography variant="subtitle2">{row.deviceModel}</Typography>
                  </TableCell>
                  <TableCell>
                    <Stack spacing={0.25}>
                      <Typography sx={{ fontFamily: 'var(--font-roboto-mono)', fontSize: 13 }} variant="body2">
                        {row.imei}
                      </Typography>
                      <Typography color="text.secondary" sx={{ fontFamily: 'var(--font-roboto-mono)' }} variant="caption">
                        {row.iccid}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Chip
                      color={row.isStolen ? 'error' : 'default'}
                      label={row.isStolen ? 'Stolen' : 'Not stolen'}
                      size="small"
                      variant={row.isStolen ? 'filled' : 'outlined'}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack spacing={0.25}>
                      <Typography variant="body2">{formatOptionalString(row.os)}</Typography>
                      <Typography color="text.secondary" variant="caption">
                        {formatOptionalString(row.firmwareVersion)}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{dayjs(row.updatedAt).format('MMM D, YYYY HH:mm')}</TableCell>
                  <TableCell align="right">
                    <Button
                      onClick={() => {
                        onDetailsClick(row);
                      }}
                      size="small"
                      variant="outlined"
                    >
                      Inspect
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>
      <Divider />
      <TablePagination
        component="div"
        count={count}
        onPageChange={(_, nextPage) => {
          onPageChange(nextPage);
        }}
        onRowsPerPageChange={(event) => {
          onRowsPerPageChange(Number(event.target.value));
        }}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Card>
  );
}
