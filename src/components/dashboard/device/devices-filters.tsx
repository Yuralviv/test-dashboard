'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';

import { useDevicesStore } from '@/stores/devices-store';

export function DevicesFilters(): React.JSX.Element {
  const search = useDevicesStore((state) => state.search);
  const setSearch = useDevicesStore((state) => state.setSearch);

  return (
    <Card sx={{ p: 2 }}>
      <Stack spacing={1}>
        <OutlinedInput
          fullWidth
          onChange={(event) => {
            setSearch(event.target.value);
          }}
          placeholder="Filter the fleet by IMEI, ICCID, or model"
          startAdornment={
            <InputAdornment position="start">
              <MagnifyingGlassIcon fontSize="var(--icon-fontSize-md)" />
            </InputAdornment>
          }
          sx={{ maxWidth: '500px' }}
          value={search}
        />
        <Typography color="text.secondary" variant="caption">
          Fleet filter by IMEI, ICCID, or model.
        </Typography>
      </Stack>
    </Card>
  );
}
