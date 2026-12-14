import type { DeviceGeo } from '@/types/device';

export function getValidGeoPoints(geo?: DeviceGeo[] | null): DeviceGeo[] {
  if (!Array.isArray(geo)) {
    return [];
  }

  const points: DeviceGeo[] = [];

  for (const point of geo) {
    const lat = Number(point?.lat);
    const lng = Number(point?.lng);

    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      points.push({ lat, lng });
    }
  }

  return points;
}

export function hasValidGeo(geo?: DeviceGeo[] | null): boolean {
  return getValidGeoPoints(geo).length > 0;
}

export function getLatestGeoPoint(geo?: DeviceGeo[] | null): DeviceGeo | null {
  const points = getValidGeoPoints(geo);
  return points.at(-1) ?? null;
}

export function toLatLngPositions(points: DeviceGeo[]): [number, number][] {
  return points.map((point) => [point.lat, point.lng]);
}
