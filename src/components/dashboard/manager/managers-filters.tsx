'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';

import { useManagersStore } from '@/stores/managers-store';

export function ManagersFilters(): React.JSX.Element {
  const search = useManagersStore((state) => state.search);
  const setSearch = useManagersStore((state) => state.setSearch);

  return (
    <Card sx={{ p: 2 }}>
      <OutlinedInput
        fullWidth
        onChange={(event) => {
          setSearch(event.target.value);
        }}
        placeholder="Search by name, email or role"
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
