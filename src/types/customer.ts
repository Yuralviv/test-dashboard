import type { Device } from '@/types/device';

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface CustomerProfile extends Customer {
  phoneNumber?: string;
  address?: string;
  address2?: string;
  city?: string;
  postalCode?: string;
  id_country?: number;
  countryName?: string;
  countryShort?: string;
  id_state?: number;
  stateName?: string;
}

export interface CustomerWithDevices extends Customer {
  devices: Device[];
}

export type CustomerMatchField = 'email' | 'iccid' | 'imei';

export interface CustomerSearchResult {
  customer: CustomerWithDevices;
  visibleDevices: Device[];
  matchedBy: CustomerMatchField | null;
  matchLabel: string | null;
  hasMoreDevices: boolean;
  totalDeviceCount: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedCustomerListResponse {
  data: CustomerWithDevices[];
  meta: PaginationMeta;
}

export interface SearchCustomerSummary {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  deviceCount: number;
}

export interface ApiCustomerSearchResult {
  customer: SearchCustomerSummary;
  devices: Device[];
  matchedBy: CustomerMatchField;
}

export interface CustomerSearchResponse {
  data: ApiCustomerSearchResult[];
}
