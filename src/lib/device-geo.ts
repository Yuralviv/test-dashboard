import type { DeviceGeo } from '@/types/device';

export function hasValidGeo(geo?: DeviceGeo): geo is DeviceGeo {
  return geo?.lat != null && geo?.lng != null && !Number.isNaN(geo.lat) && !Number.isNaN(geo.lng);
}
