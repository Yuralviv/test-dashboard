'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import TablePagination from '@mui/material/TablePagination';
import Typography from '@mui/material/Typography';

import { CustomerDetailsModal } from '@/components/dashboard/customer/customer-details-modal';
import { CustomerPanel } from '@/components/dashboard/customer/customer-panel';
import { CustomersSearch } from '@/components/dashboard/customer/customers-search';
import { DeviceDetailsModal } from '@/components/dashboard/device/device-details-modal';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useCustomerSearch, useCustomersList } from '@/hooks/queries/use-customers';
import { loadAllCustomerDevices } from '@/lib/api/customers';
import { mapListCustomerToResult, mapSearchResultToUi } from '@/lib/customer-mappers';
import { toCustomerProfile } from '@/lib/customer-profile';
import { useCustomersStore } from '@/stores/customers-store';
import type { CustomerProfile, CustomerSearchResult } from '@/types/customer';
import type { Device } from '@/types/device';

const MIN_SEARCH_LENGTH = 2;
const SEARCH_DEBOUNCE_MS = 300;

export function CustomersPageContent(): React.JSX.Element {
  const search = useCustomersStore((state) => state.search);
  const page = useCustomersStore((state) => state.page);
  const rowsPerPage = useCustomersStore((state) => state.rowsPerPage);
  const setPage = useCustomersStore((state) => state.setPage);
  const setRowsPerPage = useCustomersStore((state) => state.setRowsPerPage);

  const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);
  const [selectedCustomer, setSelectedCustomer] = React.useState<CustomerProfile | null>(null);
  const [selectedCustomerDeviceCount, setSelectedCustomerDeviceCount] = React.useState(0);
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(new Set());

  const debouncedSearch = useDebouncedValue(search.trim(), SEARCH_DEBOUNCE_MS);
  const isSearching = debouncedSearch.length >= MIN_SEARCH_LENGTH;
  const isSearchPending = isSearching && debouncedSearch !== search.trim();

  const listQuery = useCustomersList(page + 1, rowsPerPage);
  const searchQuery = useCustomerSearch(debouncedSearch, isSearching);

  const activeQuery = isSearching ? searchQuery : listQuery;
  const { isError, error, isFetching, isLoading, refetch } = activeQuery;

  const results = React.useMemo((): CustomerSearchResult[] => {
    if (isSearching) {
      if (!searchQuery.data) {
        return [];
      }

      return searchQuery.data.data.map((item) => mapSearchResultToUi(item));
    }

    if (!listQuery.data) {
      return [];
    }

    return listQuery.data.data.map((item) => mapListCustomerToResult(item));
  }, [isSearching, listQuery.data, searchQuery.data]);

  React.useEffect(() => {
    if (isSearching && results.length > 0) {
      setExpandedIds(new Set(results.map((result) => result.customer.id)));
      return;
    }

    if (!isSearching) {
      setExpandedIds(new Set());
    }
  }, [isSearching, results]);

  function getSubtitle(): string {
    if (isSearchPending) {
      return `Searching for "${search.trim()}"…`;
    }

    if (isSearching) {
      if (results.length === 0) {
        return `No results for "${debouncedSearch}"`;
      }

      return `${results.length} customer${results.length === 1 ? '' : 's'} found for "${debouncedSearch}"`;
    }

    const total = listQuery.data?.meta.total ?? 0;

    return `${total} account${total === 1 ? '' : 's'}${isFetching ? ' · Updating…' : ''}`;
  }

  if (!isSearching && isLoading) {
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
        {error instanceof Error ? error.message : 'Failed to load customers'}
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4">Customers</Typography>
        <Typography color="text.secondary" variant="body2">
          People and the trolleys on their account. Open a card for contact details.
        </Typography>
        <Typography color="text.secondary" variant="body2">
          {getSubtitle()}
        </Typography>
      </Stack>

      <CustomersSearch />

      {isSearching && (isLoading || isSearchPending) ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      ) : results.length > 0 ? (
        <Stack spacing={1.5}>
          {results.map((result) => (
            <CustomerPanel
              expanded={expandedIds.has(result.customer.id)}
              key={result.customer.id}
              onAccountClick={(customer) => {
                setSelectedCustomer(toCustomerProfile(customer));
                setSelectedCustomerDeviceCount(result.totalDeviceCount);
              }}
              onDetailsClick={setSelectedDevice}
              onExpandChange={(expanded) => {
                setExpandedIds((current) => {
                  const next = new Set(current);

                  if (expanded) {
                    next.add(result.customer.id);
                  } else {
                    next.delete(result.customer.id);
                  }

                  return next;
                });
              }}
              onLoadAllDevices={loadAllCustomerDevices}
              result={result}
              searchQuery={debouncedSearch}
            />
          ))}
        </Stack>
      ) : null}

      {isSearching && !isLoading && !isSearchPending && results.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography gutterBottom variant="subtitle1">
            No customers or devices found
          </Typography>
          <Typography color="text.secondary" variant="body2">
            Search by customer email, device ICCID or IMEI.
          </Typography>
        </Card>
      ) : null}

      {!isSearching && results.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary" variant="body2">
            No customers yet. Register a customer via the mobile app or API.
          </Typography>
        </Card>
      ) : null}

      {!isSearching && (listQuery.data?.meta.total ?? 0) > 0 ? (
        <Card>
          <TablePagination
            component="div"
            count={listQuery.data?.meta.total ?? 0}
            onPageChange={(_, nextPage) => {
              setPage(nextPage);
            }}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(Number(event.target.value));
            }}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Card>
      ) : null}

      <CustomerDetailsModal
        customer={selectedCustomer}
        deviceCount={selectedCustomerDeviceCount}
        onClose={() => {
          setSelectedCustomer(null);
        }}
        open={selectedCustomer !== null}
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
