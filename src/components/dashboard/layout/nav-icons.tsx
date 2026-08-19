import type { Icon } from '@phosphor-icons/react/dist/lib/types';
import { ArrowsClockwiseIcon } from '@phosphor-icons/react/dist/ssr/ArrowsClockwise';
import { DevicesIcon } from '@phosphor-icons/react/dist/ssr/Devices';
import { GearSixIcon } from '@phosphor-icons/react/dist/ssr/GearSix';
import { MapTrifoldIcon } from '@phosphor-icons/react/dist/ssr/MapTrifold';
import { UserIcon } from '@phosphor-icons/react/dist/ssr/User';
import { UserGearIcon } from '@phosphor-icons/react/dist/ssr/UserGear';
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';

export const navIcons = {
  devices: DevicesIcon,
  'gear-six': GearSixIcon,
  managers: UserGearIcon,
  maps: MapTrifoldIcon,
  updates: ArrowsClockwiseIcon,
  user: UserIcon,
  users: UsersIcon,
} as Record<string, Icon>;
