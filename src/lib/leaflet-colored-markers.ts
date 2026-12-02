import L from 'leaflet';

const MARKER_PALETTE = [
  '#16a34a',
  '#2563eb',
  '#dc2626',
  '#d97706',
  '#7c3aed',
  '#0891b2',
  '#db2777',
  '#4b5563',
  '#0d9488',
  '#ca8a04',
] as const;

const iconCache = new Map<string, L.DivIcon>();

export function getMarkerColorForDevice(deviceId: number): string {
  const index = Math.abs(deviceId) % MARKER_PALETTE.length;
  return MARKER_PALETTE[index] ?? MARKER_PALETTE[0];
}

function createColoredMarkerIcon(color: string, selected: boolean): L.DivIcon {
  const width = selected ? 34 : 28;
  const height = selected ? 44 : 38;

  return L.divIcon({
    className: 'mc-map-marker',
    html: `<svg width="${width}" height="${height}" viewBox="0 0 24 36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path fill="${color}" stroke="${selected ? '#111827' : '#ffffff'}" stroke-width="${selected ? 2.25 : 1.5}" d="M12 36C12 36 2 22 2 14a10 10 0 1 1 20 0c0 8-10 22-10 22z"/>
      <circle cx="12" cy="14" r="3.5" fill="#ffffff" fill-opacity="0.95"/>
    </svg>`,
    iconAnchor: [width / 2, height],
    iconSize: [width, height],
  });
}

export function getDeviceMarkerIcon(deviceId: number, selected = false): L.DivIcon {
  const color = getMarkerColorForDevice(deviceId);
  const cacheKey = `${color}:${selected ? '1' : '0'}`;
  const cached = iconCache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const icon = createColoredMarkerIcon(color, selected);
  iconCache.set(cacheKey, icon);
  return icon;
}