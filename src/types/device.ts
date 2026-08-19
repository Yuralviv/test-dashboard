export interface DeviceGeo {
  lat: number;
  lng: number;
}

export interface DeviceBatteryState {
  level: number;
  charging: boolean;
}

export type DeviceOs = 'ANDROID' | 'LINUX';

export interface Device {
  id: number;
  iccid: string;
  imei: string;
  deviceModel: string;
  batteryType: string;
  os?: DeviceOs;
  firmwareVersion?: string;
  geo: DeviceGeo;
  batteryState: DeviceBatteryState;
  createdAt: string;
  updatedAt: string;
}

export interface DeviceListResponse {
  data: Device[];
}

export interface DeviceModel {
  id_deviceModel: number;
  name: string;
}

export interface DeviceModelListResponse {
  data: {
    resultList: DeviceModel[];
  };
}
