import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const maplibreWorkerSource = path.join(__dirname, 'node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs');
const maplibreWorkerDestination = path.join(__dirname, 'public/vendor/maplibre-gl-worker.mjs');

fs.mkdirSync(path.dirname(maplibreWorkerDestination), { recursive: true });
fs.copyFileSync(maplibreWorkerSource, maplibreWorkerDestination);

/** @type {import('next').NextConfig} */
const config = {
  outputFileTracingRoot: path.join(__dirname),
  turbopack: {
    root: __dirname,
  },
  experimental: {
    optimizePackageImports: ['@mui/material', '@phosphor-icons/react'],
  },
};

export default config;
