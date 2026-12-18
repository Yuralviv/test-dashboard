import type { StyleSpecification } from 'maplibre-gl';

import {
  ESRI_STREETS_GLYPHS,
  ESRI_STREETS_MAX_ZOOM,
  ESRI_STREETS_SPRITE,
  ESRI_STREETS_STYLE_URL,
  ESRI_STREETS_TILES,
  MAP_BASE_LAYERS,
} from '@/components/dashboard/maps/map-constants';

let streetsStyle: Promise<StyleSpecification> | null = null;

function loadStreetsStyle(): Promise<StyleSpecification> {
  streetsStyle ??= fetch(ESRI_STREETS_STYLE_URL)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to load street map style (${response.status})`);
      }

      const style = (await response.json()) as StyleSpecification;
      style.sprite = ESRI_STREETS_SPRITE;
      style.glyphs = ESRI_STREETS_GLYPHS;
      style.sources.esri = {
        type: 'vector',
        tiles: ESRI_STREETS_TILES,
        minzoom: 0,
        maxzoom: ESRI_STREETS_MAX_ZOOM,
        attribution: MAP_BASE_LAYERS.road.attribution,
      };

      return style;
    })
    .catch((error: unknown) => {
      streetsStyle = null;
      throw error;
    });

  return streetsStyle;
}

/** Returns a fresh style object so each map can own its copy. */
export async function loadEsriStreetsStyle(): Promise<StyleSpecification> {
  const style = await loadStreetsStyle();

  return structuredClone(style);
}
