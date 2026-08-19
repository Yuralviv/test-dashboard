'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';

import { useDevicesStore } from '@/stores/devices-store';

export function DevicesFilters(): React.JSX.Element {
  const search = useDevicesStore((state) => state.search);
  const setSearch = useDevicesStore((state) => state.setSearch);

  return (
    <Card sx={{ p: 2 }}>
      <OutlinedInput
        fullWidth
        onChange={(event) => {
          setSearch(event.target.value);
        }}
        placeholder="Search by IMEI, ICCID or model"
        startAdornment={
          <InputAdornment position="start">
            <MagnifyingGlassIcon fontSize="var(--icon-fontSize-md)" />
          </InputAdornment>
        }
        sx={{ maxWidth: '500px' }}
        value={search}
      />
    </Card>
  );
}
