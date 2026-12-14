'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import { EyeIcon } from '@phosphor-icons/react/dist/ssr/Eye';
import { EyeSlashIcon } from '@phosphor-icons/react/dist/ssr/EyeSlash';
import { Controller, useForm } from 'react-hook-form';
import { z as zod } from 'zod';

import { authClient } from '@/lib/auth/client';

const schema = zod
  .object({
    currentPassword: zod.string().min(1, { message: 'Current password is required' }),
    newPassword: zod
      .string()
      .min(8, { message: 'Password must be at least 8 characters' })
      .max(32, { message: 'Password must be at most 32 characters' }),
    confirmPassword: zod.string().min(1, { message: 'Confirm your new password' }),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type Values = zod.infer<typeof schema>;

const defaultValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
} satisfies Values;

export function UpdatePasswordForm(): React.JSX.Element {
  const [isPending, setIsPending] = React.useState(false);
  const [successOpen, setSuccessOpen] = React.useState(false);

  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<Values>({ defaultValues, resolver: zodResolver(schema) });

  const onSubmit = React.useCallback(
    async (values: Values): Promise<void> => {
      setIsPending(true);

      const { error } = await authClient.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      });

      if (error) {
        setError('root', { type: 'server', message: error });
        setIsPending(false);
        return;
      }

      reset(defaultValues);
      setSuccessOpen(true);
      setIsPending(false);
    },
    [reset, setError]
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card>
        <CardHeader subheader="Update password" title="Password" />
        <Divider />
        <CardContent>
          <Stack spacing={3} sx={{ maxWidth: 'sm' }}>
            {errors.root ? <Alert severity="error">{errors.root.message}</Alert> : null}
            <PasswordField
              control={control}
              error={errors.currentPassword?.message}
              label="Current password"
              name="currentPassword"
            />
            <PasswordField
              control={control}
              error={errors.newPassword?.message}
              helperText="8–32 characters."
              label="New password"
              name="newPassword"
            />
            <PasswordField
              control={control}
              error={errors.confirmPassword?.message}
              label="Confirm password"
              name="confirmPassword"
            />
          </Stack>
        </CardContent>
        <Divider />
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button disabled={isPending} type="submit" variant="contained">
            {isPending ? 'Updating…' : 'Update'}
          </Button>
        </CardActions>
      </Card>
      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        autoHideDuration={5000}
        onClose={(_event, reason) => {
          if (reason === 'clickaway') {
            return;
          }

          setSuccessOpen(false);
        }}
        open={successOpen}
      >
        <Alert
          onClose={() => {
            setSuccessOpen(false);
          }}
          severity="success"
          sx={{ width: '100%' }}
          variant="filled"
        >
          Password updated.
        </Alert>
      </Snackbar>
    </form>
  );
}

interface PasswordFieldProps {
  control: ReturnType<typeof useForm<Values>>['control'];
  error?: string;
  helperText?: string;
  label: string;
  name: keyof Values;
}

function PasswordField({ control, error, helperText, label, name }: PasswordFieldProps): React.JSX.Element {
  const [showPassword, setShowPassword] = React.useState(false);
  let hint: string | undefined;

  if (error) {
    hint = error;
  } else if (helperText) {
    hint = helperText;
  }

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <FormControl error={Boolean(error)} fullWidth>
          <InputLabel>{label}</InputLabel>
          <OutlinedInput
            {...field}
            endAdornment={
              showPassword ? (
                <EyeIcon
                  cursor="pointer"
                  fontSize="var(--icon-fontSize-md)"
                  onClick={() => {
                    setShowPassword(false);
                  }}
                />
              ) : (
                <EyeSlashIcon
                  cursor="pointer"
                  fontSize="var(--icon-fontSize-md)"
                  onClick={() => {
                    setShowPassword(true);
                  }}
                />
              )
            }
            label={label}
            type={showPassword ? 'text' : 'password'}
          />
          {hint ? <FormHelperText>{hint}</FormHelperText> : null}
        </FormControl>
      )}
    />
  );
}
