import { apiClient } from '@/lib/api/client';
import { unwrapApiData } from '@/lib/api/unwrap-api-response';
import type { AdminListResponse, AdminUser, CreateStaffUserPayload, UpdateStaffUserPayload } from '@/types/admin';

export async function getAdmins(): Promise<AdminListResponse> {
  const response = await apiClient<AdminListResponse>('/admins/all');
  return unwrapApiData<AdminListResponse>(response);
}

export async function createStaffUser(payload: CreateStaffUserPayload): Promise<AdminUser> {
  const response = await apiClient<AdminUser>('/auth/crm/registration', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  return unwrapApiData<AdminUser>(response);
}

export async function updateStaffUser(id: string, payload: UpdateStaffUserPayload): Promise<AdminUser> {
  const response = await apiClient<AdminUser>(`/admins/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

  return unwrapApiData<AdminUser>(response);
}

export async function deleteStaffUser(id: string): Promise<void> {
  await apiClient<unknown>(`/admins/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
