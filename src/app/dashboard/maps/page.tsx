import * as React from 'react';
import type { Metadata } from 'next';

import { MapsPageContent } from '@/components/dashboard/maps/maps-page-content';
import { config } from '@/config';

export const metadata = { title: `Maps | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return <MapsPageContent />;
}