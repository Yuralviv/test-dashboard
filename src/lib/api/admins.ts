import { apiClient } from '@/lib/api/client';
import { unwrapApiData } from '@/lib/api/unwrap-api-response';
import type { AdminListResponse } from '@/types/admin';

export async function getAdmins(): Promise<AdminListResponse> {
  const response = await apiClient<AdminListResponse>('/admins/all');
  return unwrapApiData<AdminListResponse>(response);
}
