/** Fixed height for dashboard map views (Leaflet needs explicit pixel height). */
export const DASHBOARD_MAP_HEIGHT_PX = 500;

export type MapBaseLayer = 'road' | 'satellite';

const ESRI_VECTOR_TILE_SERVER =
  'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer';

/**
 * Road tiles are Esri's current vector World Basemap.
 * The previous World_Street_Map raster service stopped receiving updates in 2021.
 */
export const ESRI_STREETS_STYLE_URL = `${ESRI_VECTOR_TILE_SERVER}/resources/styles/root.json`;

export const ESRI_STREETS_TILES = [`${ESRI_VECTOR_TILE_SERVER}/tile/{z}/{y}/{x}.pbf`];

export const ESRI_STREETS_SPRITE = `${ESRI_VECTOR_TILE_SERVER}/resources/sprites/sprite`;

export const ESRI_STREETS_GLYPHS = `${ESRI_VECTOR_TILE_SERVER}/resources/fonts/{fontstack}/{range}.pbf`;

/** Vector tiles are authored through this zoom; higher zooms overscale them. */
export const ESRI_STREETS_MAX_ZOOM = 16;

type RasterMapLayer = {
  attribution: string;
  kind: 'raster';
  label: string;
  maxZoom: number;
  url: string;
};

type VectorMapLayer = {
  attribution: string;
  kind: 'vector';
  label: string;
};

export const MAP_BASE_LAYERS: Record<MapBaseLayer, RasterMapLayer | VectorMapLayer> = {
  road: {
    attribution:
      '&copy; <a href="https://www.esri.com/">Esri</a>, TomTom, Garmin, FAO, NOAA, USGS, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, and the GIS User Community',
    kind: 'vector',
    label: 'Road',
  },
  satellite: {
    attribution:
      '&copy; <a href="https://www.esri.com/">Esri</a>, Vantor, Earthstar Geographics, and the GIS User Community',
    kind: 'raster',
    label: 'Satellite',
    maxZoom: 19,
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  },
};
