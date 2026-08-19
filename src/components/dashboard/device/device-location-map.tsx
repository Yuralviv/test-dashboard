'use client';

import 'leaflet/dist/leaflet.css';

import * as React from 'react';
import Box from '@mui/material/Box';
import L from 'leaflet';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';

const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export interface DeviceLocationMapProps {
  lat: number;
  lng: number;
}

export function DeviceLocationMap({ lat, lng }: DeviceLocationMapProps): React.JSX.Element {
  return (
    <Box
      sx={{
        height: 280,
        width: '100%',
        '& .leaflet-container': {
          borderRadius: 1,
          height: '100%',
          width: '100%',
        },
      }}
    >
      <MapContainer center={[lat, lng]} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }} zoom={15}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker icon={markerIcon} position={[lat, lng]} />
      </MapContainer>
    </Box>
  );
}
