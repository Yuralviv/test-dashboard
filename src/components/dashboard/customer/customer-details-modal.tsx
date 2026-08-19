'use client';

import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { PhoneIcon } from '@phosphor-icons/react/dist/ssr/Phone';
import { XIcon } from '@phosphor-icons/react/dist/ssr/X';

import type { CustomerProfile } from '@/types/customer';

export interface CustomerDetailsModalProps {
  customer: CustomerProfile | null;
  deviceCount: number;
  onClose: () => void;
  open: boolean;
}

export function CustomerDetailsModal({
  customer,
  deviceCount,
  onClose,
  open,
}: CustomerDetailsModalProps): React.JSX.Element {
  if (!customer) {
    return <></>;
  }

  const customerName = `${customer.firstName} ${customer.lastName}`;
  const initials = `${customer.firstName.charAt(0)}${customer.lastName.charAt(0)}`.toUpperCase();
  const addressLines = formatAddress(customer);

  return (
    <Dialog fullWidth maxWidth="sm" onClose={onClose} open={open}>
      <DialogTitle sx={{ alignItems: 'flex-start', display: 'flex', justifyContent: 'space-between', pb: 2, pr: 1 }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Avatar sx={{ bgcolor: 'primary.main', height: 56, width: 56 }}>{initials}</Avatar>
          <Stack spacing={0.75} sx={{ minWidth: 0 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
              <Typography noWrap variant="h6">
                {customerName}
              </Typography>
              <Chip color="info" label="Mock profile" size="small" variant="outlined" />
            </Stack>
            <Typography color="text.secondary" noWrap variant="body2">
              {customer.email}
            </Typography>
            <Chip
              label={`${deviceCount} linked device${deviceCount === 1 ? '' : 's'}`}
              size="small"
              sx={{ alignSelf: 'flex-start' }}
              variant="outlined"
            />
          </Stack>
        </Stack>
        <IconButton aria-label="Close" onClick={onClose} sx={{ mt: -0.5 }}>
          <XIcon fontSize="var(--icon-fontSize-md)" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ pt: 2 }}>
        <Stack spacing={3}>
          <QuickContactRow customer={customer} />

          <Divider />

          <Section title="Personal">
            <Grid container spacing={2}>
              <DetailItem label="First name" value={customer.firstName} />
              <DetailItem label="Last name" value={customer.lastName} />
              <DetailItem label="Email" value={customer.email} />
              <DetailItem label="Phone number" value={customer.phoneNumber} />
            </Grid>
          </Section>

          <Divider />

          <Section title="Address">
            <Grid container spacing={2}>
              <DetailItem label="Address" value={customer.address} />
              <DetailItem label="Address 2" value={customer.address2} />
              <DetailItem label="City" value={customer.city} />
              <DetailItem label="Postal code" value={customer.postalCode} />
              <DetailItem label="State name" value={customer.stateName} />
              <DetailItem label="State ID" value={customer.id_state} />
              <DetailItem label="Country name" value={customer.countryName} />
              <DetailItem label="Country short" value={customer.countryShort} />
              <DetailItem label="Country ID" value={customer.id_country} />
            </Grid>

            {addressLines ? (
              <Box
                sx={{
                  bgcolor: 'var(--mui-palette-action-hover)',
                  borderRadius: 1,
                  mt: 0.5,
                  p: 2,
                }}
              >
                <Typography color="text.secondary" gutterBottom variant="caption">
                  Formatted address
                </Typography>
                <Typography sx={{ whiteSpace: 'pre-line' }} variant="body2">
                  {addressLines}
                </Typography>
              </Box>
            ) : null}
          </Section>

          <Divider />

          <Section title="Account">
            <Grid container spacing={2}>
              <DetailItem copyable label="Customer ID" monospace value={customer.id} />
            </Grid>
          </Section>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

interface SectionProps {
  children: React.ReactNode;
  title: string;
}

function Section({ children, title }: SectionProps): React.JSX.Element {
  return (
    <Stack spacing={1.5}>
      <Typography sx={{ fontWeight: 600 }} variant="subtitle2">
        {title}
      </Typography>
      {children}
    </Stack>
  );
}

interface QuickContactRowProps {
  customer: CustomerProfile;
}

function QuickContactRow({ customer }: QuickContactRowProps): React.JSX.Element {
  return (
    <Stack direction={{ sm: 'row', xs: 'column' }} spacing={2}>
      <Stack alignItems="center" direction="row" spacing={1} sx={{ minWidth: 0 }}>
        <EnvelopeSimpleIcon fontSize="var(--icon-fontSize-md)" />
        <Link href={`mailto:${customer.email}`} noWrap underline="hover" variant="body2">
          {customer.email}
        </Link>
      </Stack>
      {customer.phoneNumber ? (
        <Stack alignItems="center" direction="row" spacing={1}>
          <PhoneIcon fontSize="var(--icon-fontSize-md)" />
          <Link href={`tel:${customer.phoneNumber.replaceAll(' ', '')}`} underline="hover" variant="body2">
            {customer.phoneNumber}
          </Link>
        </Stack>
      ) : null}
    </Stack>
  );
}

interface DetailItemProps {
  copyable?: boolean;
  label: string;
  monospace?: boolean;
  value: string | number | undefined;
}

function DetailItem({ copyable, label, monospace, value }: DetailItemProps): React.JSX.Element {
  const displayValue = value === undefined || value === '' ? '—' : String(value);

  return (
    <Grid size={{ md: 6, xs: 12 }}>
      <Stack spacing={0.5}>
        <Typography color="text.secondary" variant="caption">
          {label}
        </Typography>
        <Typography
          sx={{
            fontFamily: monospace ? 'var(--font-roboto-mono)' : undefined,
            wordBreak: 'break-word',
          }}
          variant="body2"
        >
          {displayValue}
        </Typography>
        {copyable && displayValue !== '—' ? (
          <Typography
            component="button"
            onClick={() => {
              void navigator.clipboard.writeText(displayValue);
            }}
            sx={{
              alignSelf: 'flex-start',
              background: 'none',
              border: 'none',
              color: 'primary.main',
              cursor: 'pointer',
              font: 'inherit',
              p: 0,
              textDecoration: 'underline',
            }}
            type="button"
            variant="caption"
          >
            Copy
          </Typography>
        ) : null}
      </Stack>
    </Grid>
  );
}

function formatAddress(customer: CustomerProfile): string | null {
  const lines = [
    customer.address,
    customer.address2,
    [customer.city, customer.stateName, customer.postalCode].filter(Boolean).join(', '),
    customer.countryName,
  ].filter(Boolean);

  return lines.length > 0 ? lines.join('\n') : null;
}
