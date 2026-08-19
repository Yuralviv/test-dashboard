import * as React from 'react';
import type { Metadata } from 'next';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { config } from '@/config';

export const metadata = { title: `Updates | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Updates</Typography>
      <Typography color="text.secondary" variant="body1">
        Template page — content coming soon.
      </Typography>
    </Stack>
  );
}
