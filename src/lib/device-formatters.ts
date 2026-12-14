import type { Device, DeviceBatteryType } from '@/types/device';

export function formatOptionalString(value: string | undefined): string {
  return value ?? '—';
}

export function normalizeDeviceBatteryType(value: unknown): DeviceBatteryType | null {
  if (value == null || value === '') {
    return null;
  }

  const normalized = String(value).trim().replace(/v$/i, '');

  if (normalized === '26') {
    return '26';
  }

  if (normalized === '28') {
    return '28';
  }

  return null;
}

export function isDeviceBatteryType(value: unknown): value is DeviceBatteryType {
  return normalizeDeviceBatteryType(value) !== null;
}

export function formatBatteryType(value: unknown): string {
  const normalized = normalizeDeviceBatteryType(value);

  if (normalized) {
    return `${normalized}V`;
  }

  if (value == null || value === '') {
    return '—';
  }

  return String(value);
}

export function formatOptionalPercent(value: number | undefined): string {
  return value === undefined ? '—' : `${value}%`;
}

export function formatBatteryLevel(batteryState: Device['batteryState'] | undefined): string {
  if (batteryState && typeof batteryState === 'object') {
    return formatOptionalPercent(batteryState.level);
  }

  if (typeof batteryState === 'number' && batteryState >= 0 && batteryState <= 100) {
    return `${batteryState}%`;
  }

  return '—';
}

export function formatDeviceBatterySummary(device: Pick<Device, 'batteryState' | 'batteryType'>): string {
  const level = formatBatteryLevel(device.batteryState);

  if (level !== '—') {
    return level;
  }

  return formatBatteryType(device.batteryType);
}

export function formatOptionalBoolean(value: boolean | undefined): string {
  if (value === undefined) {
    return '—';
  }

  return value ? 'Yes' : 'No';
}

export function formatOptionalCoordinate(value: number | undefined): string {
  return value === undefined ? '—' : value.toFixed(6);
}
