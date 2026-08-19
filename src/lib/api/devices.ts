import { apiClient } from '@/lib/api/client';
import { unwrapApiData } from '@/lib/api/unwrap-api-response';
import type { Device, DeviceListResponse, DeviceModel, DeviceModelListResponse } from '@/types/device';

export async function getDeviceModels(): Promise<DeviceModel[]> {
  const response = await apiClient<DeviceModelListResponse>('/devices/models');
  return response.data.resultList;
}

export async function getDevices(): Promise<Device[]> {
  const response = await apiClient<DeviceListResponse>('/devices');
  return unwrapApiData<Device[]>(response);
}
