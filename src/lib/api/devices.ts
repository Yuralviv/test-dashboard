import { apiClient } from '@/lib/api/client';
import { unwrapApiData } from '@/lib/api/unwrap-api-response';
import type { DeviceMessage } from '@/types/device-message';
import type {
  Device,
  DeviceBatteryType,
  DeviceListResponse,
  DeviceModel,
  DeviceModelListResponse,
  DeviceStolenStatus,
} from '@/types/device';

export async function getDeviceModels(): Promise<DeviceModel[]> {
  const response = await apiClient<DeviceModelListResponse>('/devices/models');
  return response.data.resultList;
}

export async function getDevices(): Promise<Device[]> {
  const response = await apiClient<DeviceListResponse>('/devices');
  return unwrapApiData<Device[]>(response);
}

export async function updateDeviceBatteryType(
  imei: string,
  batteryType: DeviceBatteryType
): Promise<Device> {
  const response = await apiClient<{ data: Device }>(`/devices/${encodeURIComponent(imei)}/battery-type`, {
    method: 'PATCH',
    body: JSON.stringify({ batteryType }),
  });

  return unwrapApiData<Device>(response);
}

export async function updateDeviceStolenStatus(
  imei: string,
  isStolen: boolean
): Promise<DeviceStolenStatus> {
  const response = await apiClient<{ data: DeviceStolenStatus }>(
    `/devices/${encodeURIComponent(imei)}/stolen`,
    {
      method: 'PUT',
      body: JSON.stringify({ isStolen }),
    }
  );

  return unwrapApiData<DeviceStolenStatus>(response);
}

export async function getDeviceMessages(imei: string): Promise<DeviceMessage[]> {
  const response = await apiClient<unknown>(`/devices/${encodeURIComponent(imei)}/messages`);
  const unwrapped = unwrapApiData<DeviceMessage[]>(response);

  return Array.isArray(unwrapped) ? unwrapped : [];
}

export async function deleteDeviceMessage(imei: string, messageId: number): Promise<void> {
  await apiClient<unknown>(
    `/devices/${encodeURIComponent(imei)}/messages/${encodeURIComponent(String(messageId))}`,
    { method: 'DELETE' }
  );
}

export async function createDeviceMessage(imei: string, text: string): Promise<DeviceMessage> {
  const response = await apiClient<{ data: DeviceMessage }>(`/devices/${encodeURIComponent(imei)}/messages`, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });

  return unwrapApiData<DeviceMessage>(response);
}
