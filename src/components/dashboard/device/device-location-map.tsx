'use client';

import 'leaflet/dist/leaflet.css';

import * as React from 'react';
import Box from '@mui/material/Box';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';

import { leafletMarkerIcon } from '@/lib/leaflet-marker-icon';

export interface DeviceLocationMapProps {
  lat: number;
  lng: number;
}

export function DeviceLocationMap({ lat, lng }: DeviceLocationMapProps): React.JSX.Element {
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
      <MapContainer center={[lat, lng]} scrollWheelZoom style={{ height: '100%', width: '100%' }} zoom={15}>
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>, World Street Map contributors'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        />
        <Marker icon={leafletMarkerIcon} position={[lat, lng]} />
      </MapContainer>
    </Box>
  );
}
