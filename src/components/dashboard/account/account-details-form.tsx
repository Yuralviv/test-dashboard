'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

import { useUser } from '@/hooks/use-user';

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Admin',
  MANAGER: 'Manager',
  CUSTOMER: 'Customer',
};

function formatRole(role?: string): string {
  if (!role) {
    return '';
  }

  return ROLE_LABELS[role] ?? role;
}

export function AccountDetailsForm(): React.JSX.Element {
  const { user } = useUser();

  return (
    <Card>
      <CardHeader subheader="Read only" title="Account Details" />
      <Divider />
      <CardContent>
        <Grid container spacing={3}>
          <Grid size={{ md: 6, xs: 12 }}>
            <FormControl fullWidth>
              <InputLabel>First name</InputLabel>
              <OutlinedInput label="First name" name="firstName" readOnly value={user?.firstName ?? ''} />
            </FormControl>
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <FormControl fullWidth>
              <InputLabel>Last name</InputLabel>
              <OutlinedInput label="Last name" name="lastName" readOnly value={user?.lastName ?? ''} />
            </FormControl>
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <FormControl fullWidth>
              <InputLabel>Email address</InputLabel>
              <OutlinedInput label="Email address" name="email" readOnly value={user?.email ?? ''} />
            </FormControl>
          </Grid>
          <Grid size={{ md: 6, xs: 12 }}>
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <OutlinedInput label="Role" name="role" readOnly value={formatRole(user?.role)} />
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
