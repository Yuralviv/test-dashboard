export type AdminRole = 'CUSTOMER' | 'MANAGER' | 'ADMIN';

export type StaffRole = 'ADMIN' | 'MANAGER';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: AdminRole;
}

export interface AdminListResponse {
  admins: AdminUser[];
  total: number;
}

export interface CreateStaffUserPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: StaffRole;
}

export interface UpdateStaffUserPayload {
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: StaffRole;
}
