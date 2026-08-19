export type AdminRole = 'CUSTOMER' | 'MANAGER' | 'ADMIN';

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
