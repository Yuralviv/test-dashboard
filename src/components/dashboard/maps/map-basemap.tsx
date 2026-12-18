'use client';

import 'maplibre-gl/dist/maplibre-gl.css';

import * as React from 'react';
import { maplibreGL } from '@maplibre/maplibre-gl-leaflet';
import { setWorkerUrl } from 'maplibre-gl';
import { TileLayer, useMap } from 'react-leaflet';

import { MAP_BASE_LAYERS, type MapBaseLayer } from '@/components/dashboard/maps/map-constants';
import { logger } from '@/lib/default-logger';
import { loadEsriStreetsStyle } from '@/lib/esri-streets-style';

if (globalThis.window !== undefined) {
  setWorkerUrl('/vendor/maplibre-gl-worker.mjs');
}

export function MapBasemap({ baseLayer }: { baseLayer: MapBaseLayer }): React.JSX.Element | null {
  const layer = MAP_BASE_LAYERS[baseLayer];

  if (layer.kind === 'raster') {
    return <TileLayer attribution={layer.attribution} maxZoom={layer.maxZoom} url={layer.url} />;
  }

  return <VectorBasemap />;
}

function VectorBasemap(): null {
  const map = useMap();

  React.useEffect(() => {
    let removed = false;
    let layer: ReturnType<typeof maplibreGL> | null = null;

    loadEsriStreetsStyle()
      .then((style) => {
        if (removed) {
          return;
        }

        layer = maplibreGL({
          maplibreLogo: false,
          style,
        });
        layer.addTo(map);

        layer.getMaplibreMap().on('error', (event) => {
          logger.error('Street map failed to render', event.error);
        });

        map.invalidateSize();
      })
      .catch((error: unknown) => {
        logger.error('Street map style failed to load', error);
      });

    return () => {
      removed = true;

      if (layer) {
        map.removeLayer(layer);
      }
    };
  }, [map]);

  return null;
}
