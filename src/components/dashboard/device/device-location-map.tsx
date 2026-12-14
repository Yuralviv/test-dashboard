'use client';

import 'leaflet/dist/leaflet.css';

import * as React from 'react';
import Box from '@mui/material/Box';
import L from 'leaflet';
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet';

import { getLatestGeoPoint, toLatLngPositions } from '@/lib/device-geo';
import { getDeviceMarkerIcon, getMarkerColorForDevice } from '@/lib/leaflet-colored-markers';
import type { DeviceGeo } from '@/types/device';

export interface DeviceLocationMapProps {
  deviceId: number;
  points: DeviceGeo[];
}

function FitTrack({ positions }: { positions: [number, number][] }): null {
  const map = useMap();
  const positionsRef = React.useRef(positions);
  const positionsKey = positions.map((position) => position.join(',')).join(';');

  positionsRef.current = positions;

  React.useEffect(() => {
    const current = positionsRef.current;

    if (current.length === 0) {
      return;
    }

    if (current.length === 1) {
      map.setView(current[0], 15);
      return;
    }

    map.fitBounds(L.latLngBounds(current), { padding: [24, 24] });
  }, [map, positionsKey]);

  return null;
}

export function DeviceLocationMap({ deviceId, points }: DeviceLocationMapProps): React.JSX.Element | null {
  const positions = toLatLngPositions(points);
  const latest = getLatestGeoPoint(points);

  if (!latest) {
    return null;
  }

  const color = getMarkerColorForDevice(deviceId);

  return (
    <Box
      sx={{
        height: 400,
        width: '100%',
        '& .leaflet-container': {
          borderRadius: 1,
          height: '100%',
          width: '100%',
        },
      }}
    >
      <MapContainer center={[latest.lat, latest.lng]} scrollWheelZoom style={{ height: '100%', width: '100%' }} zoom={15}>
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>, World Street Map contributors'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        />
        <FitTrack positions={positions} />
        {positions.length > 1 ? <Polyline pathOptions={{ color, opacity: 0.9, weight: 4 }} positions={positions} /> : null}
        <Marker icon={getDeviceMarkerIcon(deviceId)} position={[latest.lat, latest.lng]} />
      </MapContainer>
    </Box>
  );
}
