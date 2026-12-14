'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { EyeIcon } from '@phosphor-icons/react/dist/ssr/Eye';
import { EyeSlashIcon } from '@phosphor-icons/react/dist/ssr/EyeSlash';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';
import { Controller, useForm } from 'react-hook-form';
import { z as zod } from 'zod';

import type { AdminUser, StaffRole } from '@/types/admin';
import { useDeleteStaffUser } from '@/hooks/queries/use-delete-staff-user';
import { useUpdateStaffUser } from '@/hooks/queries/use-update-staff-user';

const schema = zod.object({
  email: zod.string().trim().min(1, { message: 'Email is required' }).email({ message: 'Enter a valid email' }),
  password: zod.string().refine((value) => value.length === 0 || (value.length >= 8 && value.length <= 32), {
    message: 'Password must be 8–32 characters',
  }),
  firstName: zod.string().trim().max(100, { message: 'First name must be at most 100 characters' }),
  lastName: zod.string().trim().max(100, { message: 'Last name must be at most 100 characters' }),
  role: zod.enum(['ADMIN', 'MANAGER']),
});

type Values = zod.infer<typeof schema>;

const emptyValues = {
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  role: 'MANAGER',
} satisfies Values;

function toStaffRole(role: AdminUser['role']): StaffRole {
  return role === 'ADMIN' ? 'ADMIN' : 'MANAGER';
}

export interface EditUserDialogProps {
  currentUserId?: string;
  isLastAdmin?: boolean;
  onClose: () => void;
  open: boolean;
  user: AdminUser | null;
}

export function EditUserDialog({
  currentUserId,
  isLastAdmin = false,
  onClose,
  open,
  user,
}: EditUserDialogProps): React.JSX.Element {
  const updateMutation = useUpdateStaffUser();
  const deleteMutation = useDeleteStaffUser();
  const [showPassword, setShowPassword] = React.useState(false);
  const [confirmDelete, setConfirmDelete] = React.useState(false);
  const [successOpen, setSuccessOpen] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ defaultValues: emptyValues, resolver: zodResolver(schema) });

  const wasOpen = React.useRef(false);

  React.useEffect(() => {
    if (open && user && !wasOpen.current) {
      reset({
        email: user.email,
        password: '',
        firstName: user.firstName,
        lastName: user.lastName,
        role: toStaffRole(user.role),
      });
      updateMutation.reset();
      deleteMutation.reset();
      setShowPassword(false);
      setConfirmDelete(false);
    }

    wasOpen.current = open;
  }, [deleteMutation, open, reset, updateMutation, user]);

  const isPending = updateMutation.isPending || deleteMutation.isPending;
  const isSelf = Boolean(user && currentUserId && user.id === currentUserId);

  const handleClose = React.useCallback((): void => {
    if (isPending) {
      return;
    }

    setConfirmDelete(false);
    onClose();
  }, [isPending, onClose]);

  const handleSuccessClose = React.useCallback((_event?: React.SyntheticEvent | Event, reason?: string): void => {
    if (reason === 'clickaway') {
      return;
    }

    setSuccessOpen(false);
  }, []);

  const onSubmit = React.useCallback(
    async (values: Values): Promise<void> => {
      if (!user) {
        return;
      }

      try {
        const updated = await updateMutation.mutateAsync({
          id: user.id,
          email: values.email,
          firstName: values.firstName,
          lastName: values.lastName,
          role: values.role,
          ...(values.password ? { password: values.password } : {}),
        });
        setSuccessMessage(`Account for ${updated.email || values.email} was updated.`);
        setSuccessOpen(true);
        onClose();
      } catch {
        // The mutation error is rendered below the form.
      }
    },
    [onClose, updateMutation, user]
  );

  const onDelete = React.useCallback(async (): Promise<void> => {
    if (!user) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(user.id);
      setSuccessMessage(`Account for ${user.email} was deleted.`);
      setSuccessOpen(true);
      setConfirmDelete(false);
      onClose();
    } catch {
      // The mutation error is rendered in the confirm dialog.
    }
  }, [deleteMutation, onClose, user]);

  const errorMessage =
    (updateMutation.error instanceof Error ? updateMutation.error.message : null) ??
    (deleteMutation.error instanceof Error && !confirmDelete ? deleteMutation.error.message : null);
  const deleteErrorMessage = deleteMutation.error instanceof Error ? deleteMutation.error.message : null;
  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() || user.email : '';

  return (
    <React.Fragment>
      <Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
        <DialogTitle sx={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', pr: 1 }}>
          <Stack spacing={0.5}>
            <Typography variant="h6">Edit user</Typography>
            <Typography color="text.secondary" variant="body2">
              Email, password, name, and role.
            </Typography>
          </Stack>
          <IconButton aria-label="Close" disabled={isPending} onClick={handleClose}>
            <XIcon fontSize="var(--icon-fontSize-md)" />
          </IconButton>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Stack spacing={2}>
              {errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}
              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <FormControl error={Boolean(errors.email)} fullWidth>
                    <InputLabel>Email address</InputLabel>
                    <OutlinedInput {...field} label="Email address" type="email" />
                    {errors.email ? <FormHelperText>{errors.email.message}</FormHelperText> : null}
                  </FormControl>
                )}
              />
              <Controller
                control={control}
                name="firstName"
                render={({ field }) => (
                  <FormControl error={Boolean(errors.firstName)} fullWidth>
                    <InputLabel>First name</InputLabel>
                    <OutlinedInput {...field} label="First name" />
                    {errors.firstName ? <FormHelperText>{errors.firstName.message}</FormHelperText> : null}
                  </FormControl>
                )}
              />
              <Controller
                control={control}
                name="lastName"
                render={({ field }) => (
                  <FormControl error={Boolean(errors.lastName)} fullWidth>
                    <InputLabel>Last name</InputLabel>
                    <OutlinedInput {...field} label="Last name" />
                    {errors.lastName ? <FormHelperText>{errors.lastName.message}</FormHelperText> : null}
                  </FormControl>
                )}
              />
              <Controller
                control={control}
                name="role"
                render={({ field }) => (
                  <FormControl error={Boolean(errors.role)} fullWidth>
                    <InputLabel id="edit-user-role-label">Role</InputLabel>
                    <Select {...field} label="Role" labelId="edit-user-role-label">
                      <MenuItem value="ADMIN">Admin</MenuItem>
                      <MenuItem value="MANAGER">Manager</MenuItem>
                    </Select>
                    {errors.role ? <FormHelperText>{errors.role.message}</FormHelperText> : null}
                  </FormControl>
                )}
              />
              <Controller
                control={control}
                name="password"
                render={({ field }) => (
                  <FormControl error={Boolean(errors.password)} fullWidth>
                    <InputLabel>New password</InputLabel>
                    <OutlinedInput
                      {...field}
                      endAdornment={
                        showPassword ? (
                          <EyeIcon
                            cursor="pointer"
                            fontSize="var(--icon-fontSize-md)"
                            onClick={(): void => {
                              setShowPassword(false);
                            }}
                          />
                        ) : (
                          <EyeSlashIcon
                            cursor="pointer"
                            fontSize="var(--icon-fontSize-md)"
                            onClick={(): void => {
                              setShowPassword(true);
                            }}
                          />
                        )
                      }
                      label="New password"
                      type={showPassword ? 'text' : 'password'}
                    />
                    {errors.password ? (
                      <FormHelperText>{errors.password.message}</FormHelperText>
                    ) : (
                      <FormHelperText>Leave blank to keep the current password. 8–32 characters.</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'space-between' }}>
            {isSelf ? (
              <span />
            ) : (
              <Tooltip title={isLastAdmin ? 'The last admin cannot be deleted' : ''}>
                <span>
                  <Button
                    color="error"
                    disabled={isPending || !user || isLastAdmin}
                    onClick={() => {
                      setConfirmDelete(true);
                    }}
                  >
                    Delete
                  </Button>
                </span>
              </Tooltip>
            )}
            <Stack direction="row" spacing={1}>
              <Button color="secondary" disabled={isPending} onClick={handleClose}>
                Cancel
              </Button>
              <Button disabled={isPending || !user} type="submit" variant="contained">
                {updateMutation.isPending ? 'Saving…' : 'Save'}
              </Button>
            </Stack>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog
        fullWidth
        maxWidth="xs"
        onClose={() => {
          if (!deleteMutation.isPending) {
            setConfirmDelete(false);
          }
        }}
        open={confirmDelete}
      >
        <DialogTitle>Delete account</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            {deleteErrorMessage ? <Alert severity="error">{deleteErrorMessage}</Alert> : null}
            <Typography variant="body2">Delete {displayName}? This cannot be undone.</Typography>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            color="secondary"
            disabled={deleteMutation.isPending}
            onClick={() => {
              setConfirmDelete(false);
            }}
          >
            Cancel
          </Button>
          <Button color="error" disabled={deleteMutation.isPending} onClick={() => void onDelete()} variant="contained">
            {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={5000}
        onClose={handleSuccessClose}
        open={successOpen}
      >
        <Alert onClose={handleSuccessClose} severity="success" sx={{ width: '100%' }} variant="filled">
          {successMessage}
        </Alert>
      </Snackbar>
    </React.Fragment>
  );
}
