'use client';

import 'leaflet/dist/leaflet.css';

import * as React from 'react';
import Box from '@mui/material/Box';
import L from 'leaflet';
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';

import { DASHBOARD_MAP_HEIGHT_PX } from '@/components/dashboard/maps/map-constants';
import { getDeviceMarkerIcon } from '@/lib/leaflet-colored-markers';
import type { Device } from '@/types/device';

const DEFAULT_CENTER: [number, number] = [51.5074, -0.1278];
const DEFAULT_ZOOM = 6;

export interface DevicesMapProps {
  devices: Device[];
  onDeviceSelect: (device: Device) => void;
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
    if (devices.length === 0) {
      map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
      return;
    }

    if (devices.length === 1) {
      const { lat, lng } = devices[0].geo;
      map.setView([lat, lng], 13);
      return;
    }

    const bounds = L.latLngBounds(devices.map((device) => [device.geo.lat, device.geo.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [48, 48] });
  }, [devices, map]);

  return null;
}

export function DevicesMap({ devices, onDeviceSelect, selectedDeviceId }: DevicesMapProps): React.JSX.Element {
  const initialCenter = devices[0] ? ([devices[0].geo.lat, devices[0].geo.lng] as [number, number]) : DEFAULT_CENTER;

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
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>, World Street Map contributors'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        />
        <MapInvalidateSize />
        <FitMapToDevices devices={devices} />
        {devices.map((device) => {
          const isSelected = selectedDeviceId === device.id;
          const dimmed = selectedDeviceId != null && !isSelected;

          return (
            <Marker
              eventHandlers={{
                click: () => {
                  onDeviceSelect(device);
                },
              }}
              icon={getDeviceMarkerIcon(device.id, isSelected)}
              key={device.id}
              opacity={dimmed ? 0.55 : 1}
              position={[device.geo.lat, device.geo.lng]}
              zIndexOffset={isSelected ? 1000 : 0}
            />
          );
        })}
      </MapContainer>
    </Box>
  );
}