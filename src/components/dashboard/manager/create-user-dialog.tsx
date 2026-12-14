'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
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

import { useCreateStaffUser } from '@/hooks/queries/use-create-staff-user';

const schema = zod.object({
  email: zod.string().trim().min(1, { message: 'Email is required' }).email({ message: 'Enter a valid email' }),
  password: zod
    .string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .max(32, { message: 'Password must be at most 32 characters' }),
  firstName: zod.string().trim().max(100, { message: 'First name must be at most 100 characters' }),
  lastName: zod.string().trim().max(100, { message: 'Last name must be at most 100 characters' }),
  role: zod.enum(['ADMIN', 'MANAGER']),
});

type Values = zod.infer<typeof schema>;

const defaultValues = {
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  role: 'MANAGER',
} satisfies Values;

export interface CreateUserDialogProps {
  onClose: () => void;
  open: boolean;
}

export function CreateUserDialog({ onClose, open }: CreateUserDialogProps): React.JSX.Element {
  const { mutateAsync, isPending, error, reset: resetMutation } = useCreateStaffUser();
  const [showPassword, setShowPassword] = React.useState(false);
  const [successOpen, setSuccessOpen] = React.useState(false);
  const [createdEmail, setCreatedEmail] = React.useState('');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ defaultValues, resolver: zodResolver(schema) });

  const wasOpen = React.useRef(false);

  React.useEffect(() => {
    if (open && !wasOpen.current) {
      reset(defaultValues);
      resetMutation();
      setShowPassword(false);
    }

    wasOpen.current = open;
  }, [open, reset, resetMutation]);

  const handleClose = React.useCallback((): void => {
    if (isPending) {
      return;
    }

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
      try {
        const created = await mutateAsync({
          email: values.email,
          password: values.password,
          firstName: values.firstName,
          lastName: values.lastName,
          role: values.role,
        });
        setCreatedEmail(created.email || values.email);
        setSuccessOpen(true);
        onClose();
      } catch {
        // The mutation error is rendered below the form.
      }
    },
    [mutateAsync, onClose]
  );

  const errorMessage = error instanceof Error ? error.message : null;

  return (
    <React.Fragment>
      <Dialog fullWidth maxWidth="sm" onClose={handleClose} open={open}>
        <DialogTitle sx={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', pr: 1 }}>
          <Stack spacing={0.5}>
            <Typography variant="h6">Create user</Typography>
            <Typography color="text.secondary" variant="body2">
              Email, password, name, and role. The password is emailed to them.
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
                    <InputLabel id="create-user-role-label">Role</InputLabel>
                    <Select {...field} label="Role" labelId="create-user-role-label">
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
                    <InputLabel>Password</InputLabel>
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
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                    />
                    {errors.password ? (
                      <FormHelperText>{errors.password.message}</FormHelperText>
                    ) : (
                      <FormHelperText>8–32 characters. This is the login password we email.</FormHelperText>
                    )}
                  </FormControl>
                )}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button color="secondary" disabled={isPending} onClick={handleClose}>
              Cancel
            </Button>
            <Button disabled={isPending} type="submit" variant="contained">
              {isPending ? 'Creating…' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={5000}
        onClose={handleSuccessClose}
        open={successOpen}
      >
        <Alert onClose={handleSuccessClose} severity="success" sx={{ width: '100%' }} variant="filled">
          Account for {createdEmail} was created successfully.
        </Alert>
      </Snackbar>
    </React.Fragment>
  );
}
