'use client';

import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CaretDownIcon } from '@phosphor-icons/react/dist/ssr/CaretDown';

import { CustomerDevicesTable } from '@/components/dashboard/customer/customer-devices-table';
import { HighlightText } from '@/components/dashboard/customer/highlight-text';
import type { CustomerSearchResult } from '@/types/customer';
import type { Device } from '@/types/device';

interface CustomerPanelProps {
  expanded: boolean;
  onAccountClick: (customer: CustomerSearchResult['customer']) => void;
  onDetailsClick: (device: Device) => void;
  onExpandChange: (expanded: boolean) => void;
  onLoadAllDevices?: (email: string) => Promise<Device[]>;
  result: CustomerSearchResult;
  searchQuery: string;
}

export function CustomerPanel({
  expanded,
  onAccountClick,
  onDetailsClick,
  onExpandChange,
  onLoadAllDevices,
  result,
  searchQuery,
}: CustomerPanelProps): React.JSX.Element {
  const [allDevices, setAllDevices] = React.useState<Device[] | null>(null);
  const [isLoadingAll, setIsLoadingAll] = React.useState(false);
  const { customer, hasMoreDevices, matchedBy, matchLabel, totalDeviceCount, visibleDevices } = result;

  React.useEffect(() => {
    setAllDevices(null);
    setIsLoadingAll(false);
  }, [searchQuery, customer.id]);

  const devicesToShow = allDevices ?? visibleDevices;
  const showingPartialMatch = hasMoreDevices && allDevices === null;
  const customerName = `${customer.firstName} ${customer.lastName}`;

  async function handleShowAllDevices(): Promise<void> {
    if (!onLoadAllDevices || allDevices) {
      return;
    }

    setIsLoadingAll(true);

    try {
      const devices = await onLoadAllDevices(customer.email);
      setAllDevices(devices);
    } finally {
      setIsLoadingAll(false);
    }
  }

  return (
    <Accordion
      expanded={expanded}
      onChange={(_, isExpanded) => {
        onExpandChange(isExpanded);
      }}
      sx={{
        '&:before': { display: 'none' },
        border: '1px solid var(--mui-palette-divider)',
        borderRadius: '8px !important',
        boxShadow: 'none',
        overflow: 'hidden',
      }}
    >
      <AccordionSummary expandIcon={<CaretDownIcon fontSize="var(--icon-fontSize-md)" />}>
        <Stack spacing={0.75} sx={{ minWidth: 0, pr: 1, width: '100%' }}>
          <Stack
            direction={{ sm: 'row', xs: 'column' }}
            spacing={{ sm: 2, xs: 0.5 }}
            sx={{ alignItems: { sm: 'center', xs: 'flex-start' }, justifyContent: 'space-between', width: '100%' }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600 }} variant="subtitle1">
                {customerName}
              </Typography>
              <Typography color="text.secondary" noWrap variant="body2">
                <HighlightText query={searchQuery} text={customer.email} />
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexShrink: 0 }}>
              <Button
                component="div"
                onClick={(event) => {
                  event.stopPropagation();
                  onAccountClick(customer);
                }}
                role="button"
                size="small"
                tabIndex={0}
                variant="outlined"
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    onAccountClick(customer);
                  }
                }}
              >
                Account
              </Button>
              <Chip
                label={`${totalDeviceCount} device${totalDeviceCount === 1 ? '' : 's'}`}
                size="small"
                variant="outlined"
              />
            </Stack>
          </Stack>

          {matchedBy && matchLabel ? (
            <Chip
              color={matchedBy === 'email' ? 'primary' : 'warning'}
              label={`Match: ${matchLabel}`}
              size="small"
              sx={{ alignSelf: 'flex-start' }}
            />
          ) : null}
        </Stack>
      </AccordionSummary>

      <AccordionDetails sx={{ pt: 0 }}>
        <Stack spacing={2}>
          {showingPartialMatch ? (
            <Typography color="text.secondary" variant="body2">
              Showing {visibleDevices.length} matched device{visibleDevices.length === 1 ? '' : 's'} of {totalDeviceCount}
            </Typography>
          ) : null}

          <CustomerDevicesTable devices={devicesToShow} onDetailsClick={onDetailsClick} searchQuery={searchQuery} />

          {showingPartialMatch ? (
            <Button
              disabled={isLoadingAll}
              onClick={() => {
                void handleShowAllDevices();
              }}
              size="small"
              startIcon={isLoadingAll ? <CircularProgress size={16} /> : null}
              sx={{ alignSelf: 'flex-start' }}
            >
              {isLoadingAll ? 'Loading devices…' : `Show all ${totalDeviceCount} devices`}
            </Button>
          ) : null}

          {allDevices ? (
            <Button
              onClick={() => {
                setAllDevices(null);
              }}
              size="small"
              sx={{ alignSelf: 'flex-start' }}
            >
              Show matched only
            </Button>
          ) : null}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
