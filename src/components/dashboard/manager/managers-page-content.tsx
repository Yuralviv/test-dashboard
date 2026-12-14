'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';

import { CreateUserDialog } from '@/components/dashboard/manager/create-user-dialog';
import { EditUserDialog } from '@/components/dashboard/manager/edit-user-dialog';
import { ManagersFilters } from '@/components/dashboard/manager/managers-filters';
import { ManagersTable } from '@/components/dashboard/manager/managers-table';
import { useUser } from '@/hooks/use-user';
import { useAdmins } from '@/hooks/queries/use-admins';
import { paths } from '@/paths';
import { filterAdmins } from '@/lib/admin-filters';
import { isAdmin } from '@/lib/roles';
import { paginateDevices } from '@/lib/device-filters';
import { useManagersStore } from '@/stores/managers-store';
import type { AdminUser } from '@/types/admin';

export function ManagersPageContent(): React.JSX.Element | null {
  const router = useRouter();
  const { user, isLoading: isUserLoading } = useUser();
  const canManageStaff = isAdmin(user?.role);
  const { data: admins = [], isLoading, isError, error, refetch, isFetching } = useAdmins(canManageStaff);
  const search = useManagersStore((state) => state.search);
  const page = useManagersStore((state) => state.page);
  const rowsPerPage = useManagersStore((state) => state.rowsPerPage);
  const setPage = useManagersStore((state) => state.setPage);
  const setRowsPerPage = useManagersStore((state) => state.setRowsPerPage);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<AdminUser | null>(null);

  React.useEffect(() => {
    if (!isUserLoading && !canManageStaff) {
      router.replace(paths.dashboard.customers);
    }
  }, [canManageStaff, isUserLoading, router]);

  const filteredAdmins = React.useMemo(() => filterAdmins(admins, search), [admins, search]);
  const isLastAdmin = Boolean(
    editingUser?.role === 'ADMIN' && admins.filter((admin) => admin.role === 'ADMIN').length <= 1
  );
  const paginatedAdmins = React.useMemo(
    () => paginateDevices(filteredAdmins, page, rowsPerPage),
    [filteredAdmins, page, rowsPerPage]
  );

  if (isUserLoading || !canManageStaff || isLoading) {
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
        {error instanceof Error ? error.message : 'Failed to load managers'}
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between' }}
      >
        <Stack spacing={1}>
          <Typography variant="h4">Managers</Typography>
          <Typography color="text.secondary" variant="body2">
            {filteredAdmins.length} staff member{filteredAdmins.length === 1 ? '' : 's'}
            {isFetching ? ' · Updating…' : null}
          </Typography>
        </Stack>
        <Button
          onClick={() => {
            setCreateOpen(true);
          }}
          startIcon={<PlusIcon fontSize="var(--icon-fontSize-md)" />}
          variant="contained"
        >
          Add user
        </Button>
      </Stack>
      <ManagersFilters />
      <ManagersTable
        count={filteredAdmins.length}
        onEdit={setEditingUser}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
        page={page}
        rows={paginatedAdmins}
        rowsPerPage={rowsPerPage}
      />
      <CreateUserDialog
        onClose={() => {
          setCreateOpen(false);
        }}
        open={createOpen}
      />
      <EditUserDialog
        currentUserId={user?.id}
        isLastAdmin={isLastAdmin}
        onClose={() => {
          setEditingUser(null);
        }}
        open={editingUser !== null}
        user={editingUser}
      />
    </Stack>
  );
}
