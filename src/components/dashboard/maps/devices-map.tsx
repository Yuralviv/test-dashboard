'use client';

import 'leaflet/dist/leaflet.css';

import * as React from 'react';
import Box from '@mui/material/Box';
import L from 'leaflet';
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet';

import { DASHBOARD_MAP_HEIGHT_PX, MAP_BASE_LAYERS, type MapBaseLayer } from '@/components/dashboard/maps/map-constants';
import { getValidGeoPoints, toLatLngPositions } from '@/lib/device-geo';
import { getDeviceMarkerIcon, getMarkerColorForDevice } from '@/lib/leaflet-colored-markers';
import type { Device } from '@/types/device';

const DEFAULT_CENTER: [number, number] = [51.5074, -0.1278];
const DEFAULT_ZOOM = 6;

export interface DevicesMapProps {
  baseLayer: MapBaseLayer;
  devices: Device[];
  onDeviceSelect?: (device: Device) => void;
  selectedDeviceId?: number | null;
}

function MapInvalidateSize(): null {
  const map = useMap();

  React.useEffect(() => {
    map.invalidateSize();
  }, [map]);

  return null;
}

function FitMapToDevices({ devices }: { devices: Device[] }): null {
  const map = useMap();

  React.useEffect(() => {
    const positions = devices.flatMap((device) => toLatLngPositions(getValidGeoPoints(device.geo)));

    if (positions.length === 0) {
      map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
      return;
    }

    if (positions.length === 1) {
      map.setView(positions[0], 13);
      return;
    }

    map.fitBounds(L.latLngBounds(positions), { padding: [48, 48] });
  }, [devices, map]);

  return null;
}

export function DevicesMap({
  baseLayer,
  devices,
  onDeviceSelect,
  selectedDeviceId,
}: DevicesMapProps): React.JSX.Element {
  const layer = MAP_BASE_LAYERS[baseLayer];
  const firstTrack = devices[0] ? getValidGeoPoints(devices[0].geo) : [];
  const firstPoint = firstTrack.at(-1);
  const initialCenter: [number, number] = firstPoint ? [firstPoint.lat, firstPoint.lng] : DEFAULT_CENTER;
  const orderedDevices = [...devices].sort((left, right) => {
    if (left.id === selectedDeviceId) {
      return 1;
    }

    if (right.id === selectedDeviceId) {
      return -1;
    }

    return 0;
  });

  return (
    <Box
      sx={{
        height: DASHBOARD_MAP_HEIGHT_PX,
        width: '100%',
        '& .leaflet-container': {
          borderRadius: 1,
          border: '1px solid var(--mui-palette-divider)',
          height: '100%',
          width: '100%',
        },
      }}
    >
      <MapContainer center={initialCenter} scrollWheelZoom style={{ height: '100%', width: '100%' }} zoom={DEFAULT_ZOOM}>
        <TileLayer attribution={layer.attribution} key={baseLayer} url={layer.url} />
        <MapInvalidateSize />
        <FitMapToDevices devices={devices} />
        {orderedDevices.map((device) => {
          const points = getValidGeoPoints(device.geo);
          const latest = points.at(-1);

          if (!latest) {
            return null;
          }

          const isSelected = selectedDeviceId === device.id;
          const dimmed = selectedDeviceId != null && !isSelected;
          const color = getMarkerColorForDevice(device.id);
          const positions = toLatLngPositions(points);
          const selectDevice = onDeviceSelect
            ? () => {
                onDeviceSelect(device);
              }
            : undefined;

          return (
            <React.Fragment key={device.id}>
              {positions.length > 1 ? (
                <Polyline
                  eventHandlers={selectDevice ? { click: selectDevice } : undefined}
                  pathOptions={{
                    color,
                    interactive: Boolean(selectDevice),
                    opacity: dimmed ? 0.3 : 0.9,
                    weight: isSelected ? 6 : 4,
                  }}
                  positions={positions}
                />
              ) : null}
              <Marker
                eventHandlers={selectDevice ? { click: selectDevice } : undefined}
                icon={getDeviceMarkerIcon(device.id, isSelected)}
                interactive={Boolean(selectDevice)}
                opacity={dimmed ? 0.55 : 1}
                position={[latest.lat, latest.lng]}
                zIndexOffset={isSelected ? 1000 : 0}
              />
            </React.Fragment>
          );
        })}
      </MapContainer>
    </Box>
  );
}
