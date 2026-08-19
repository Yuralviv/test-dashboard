import { apiClient } from '@/lib/api/client';
import type {
  CustomerSearchResponse,
  PaginatedCustomerListResponse,
} from '@/types/customer';
import type { Device } from '@/types/device';

export interface GetCustomersParams {
  page: number;
  limit: number;
}

export async function getCustomers(params: GetCustomersParams): Promise<PaginatedCustomerListResponse> {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
  });

  return apiClient<PaginatedCustomerListResponse>(`/customers?${searchParams.toString()}`);
}

export async function searchCustomers(query: string): Promise<CustomerSearchResponse> {
  const searchParams = new URLSearchParams({ q: query });
  return apiClient<CustomerSearchResponse>(`/customers/search?${searchParams.toString()}`);
}

export async function loadAllCustomerDevices(email: string): Promise<Device[]> {
  const response = await searchCustomers(email);
  const match =
    response.data.find((item) => item.customer.email.toLowerCase() === email.toLowerCase()) ?? response.data[0];

  return match?.devices ?? [];
}
