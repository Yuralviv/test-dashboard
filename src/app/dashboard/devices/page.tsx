import * as React from 'react';
import type { Metadata } from 'next';

import { DevicesPageContent } from '@/components/dashboard/device/devices-page-content';
import { config } from '@/config';

export const metadata = { title: `Devices | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return <DevicesPageContent />;
}
