import type { NavItemConfig } from '@/types/nav';
import { paths } from '@/paths';
import { isAdmin } from '@/lib/roles';

export const navItems = [
  { key: 'customers', title: 'Customers', href: paths.dashboard.customers, icon: 'users' },
  { key: 'devices', title: 'Devices', href: paths.dashboard.devices, icon: 'devices' },
  { key: 'maps', title: 'Maps', href: paths.dashboard.maps, icon: 'maps' },
  { key: 'managers', title: 'Managers', href: paths.dashboard.managers, icon: 'managers' },
  { key: 'settings', title: 'Settings', href: paths.dashboard.settings, icon: 'gear-six' },
] satisfies NavItemConfig[];

export function getNavItems(role?: string | null): NavItemConfig[] {
  if (isAdmin(role)) {
    return navItems;
  }

  return navItems.filter((item) => item.key !== 'managers');
}
