import type { NavItemConfig } from '@/types/nav';
import { paths } from '@/paths';

export const navItems = [
  { key: 'customers', title: 'Customers', href: paths.dashboard.customers, icon: 'users' },
  { key: 'devices', title: 'Devices', href: paths.dashboard.devices, icon: 'devices' },
  { key: 'updates', title: 'Updates', href: paths.dashboard.updates, icon: 'updates' },
  { key: 'maps', title: 'Maps', href: paths.dashboard.maps, icon: 'maps' },
  { key: 'managers', title: 'Managers', href: paths.dashboard.managers, icon: 'managers' },
  { key: 'settings', title: 'Settings', href: paths.dashboard.settings, icon: 'gear-six' },
] satisfies NavItemConfig[];
