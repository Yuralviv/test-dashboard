export interface DeviceGeo {
  lat: number;
  lng: number;
}

export interface DeviceBatteryState {
  level: number;
  charging: boolean;
}

export type DeviceOs = 'ANDROID' | 'LINUX';

export type DeviceBatteryType = '26' | '28';

export interface Device {
  id: number;
  iccid: string;
  imei: string;
  deviceModel: string;
  batteryType: string;
  pendingBatteryType?: DeviceBatteryType | null;
  isStolen?: boolean;
  os?: DeviceOs;
  firmwareVersion?: string;
  geo: DeviceGeo[] | null;
  batteryState: DeviceBatteryState | number | null;
  createdAt: string;
  updatedAt: string;
}

export interface DeviceStolenStatus {
  imei: string;
  isStolen: boolean;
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
