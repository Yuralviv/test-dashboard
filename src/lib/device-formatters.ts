import type { DeviceBatteryType } from '@/types/device';

export function formatOptionalString(value: string | undefined): string {
  return value ?? '—';
}

export function isDeviceBatteryType(value: string | null | undefined): value is DeviceBatteryType {
  return value === '26' || value === '28';
}

export function formatBatteryType(value: string | null | undefined): string {
  if (!value) {
    return '—';
  }

  return isDeviceBatteryType(value) ? `${value}V` : value;
}

export function formatOptionalPercent(value: number | undefined): string {
  return value === undefined ? '—' : `${value}%`;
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
