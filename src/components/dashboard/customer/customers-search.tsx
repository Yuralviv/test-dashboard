'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';

import { useCustomersStore } from '@/stores/customers-store';

export function CustomersSearch(): React.JSX.Element {
  const search = useCustomersStore((state) => state.search);
  const setSearch = useCustomersStore((state) => state.setSearch);

  return (
    <Card sx={{ p: 2 }}>
      <OutlinedInput
        fullWidth
        onChange={(event) => {
          setSearch(event.target.value);
        }}
        placeholder="Search by email, ICCID or IMEI"
        startAdornment={
          <InputAdornment position="start">
            <MagnifyingGlassIcon fontSize="var(--icon-fontSize-md)" />
          </InputAdornment>
        }
        endAdornment={
          search ? (
            <InputAdornment position="end">
              <IconButton
                aria-label="Clear search"
                edge="end"
                onClick={() => {
                  setSearch('');
                }}
                size="small"
              >
                <XIcon fontSize="var(--icon-fontSize-md)" />
              </IconButton>
            </InputAdornment>
          ) : null
        }
        value={search}
      />
    </Card>
  );
}
