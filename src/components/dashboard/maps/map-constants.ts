/** Fixed height for dashboard map views (Leaflet needs explicit pixel height). */
export const DASHBOARD_MAP_HEIGHT_PX = 500;

export type MapBaseLayer = 'road' | 'satellite';

export const MAP_BASE_LAYERS: Record<MapBaseLayer, { attribution: string; label: string; url: string }> = {
  road: {
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>, World Street Map contributors',
    label: 'Road',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
  },
  satellite: {
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics',
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  },
};
