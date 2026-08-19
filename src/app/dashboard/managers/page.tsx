import * as React from 'react';
import type { Metadata } from 'next';

import { ManagersPageContent } from '@/components/dashboard/manager/managers-page-content';
import { config } from '@/config';

export const metadata = { title: `Managers | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return <ManagersPageContent />;
}
