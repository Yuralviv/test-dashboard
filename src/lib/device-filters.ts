import type { Device } from '@/types/device';

export function filterDevices(devices: Device[], search: string): Device[] {
  const query = search.trim().toLowerCase();

  if (!query) {
    return devices;
  }

  return devices.filter((device) => {
    return (
      device.imei.toLowerCase().includes(query) ||
      device.iccid.toLowerCase().includes(query) ||
      device.deviceModel.toLowerCase().includes(query) ||
      device.batteryType.toLowerCase().includes(query)
    );
  });
}

export function paginateDevices<T>(rows: T[], page: number, rowsPerPage: number): T[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}
