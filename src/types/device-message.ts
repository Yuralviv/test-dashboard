export interface DeviceMessageIssuer {
  id: string | null;
  email: string;
  name: string;
}

export interface DeviceMessage {
  id: number;
  imei: string;
  text: string;
  issuedBy: DeviceMessageIssuer;
  issuedAt: string;
}
