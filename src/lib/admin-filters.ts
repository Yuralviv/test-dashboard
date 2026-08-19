import type { AdminUser } from '@/types/admin';

export function filterAdmins(admins: AdminUser[], search: string): AdminUser[] {
  const query = search.trim().toLowerCase();

  if (!query) {
    return admins;
  }

  return admins.filter((admin) => {
    const fullName = `${admin.firstName} ${admin.lastName}`.toLowerCase();

    return (
      fullName.includes(query) ||
      admin.email.toLowerCase().includes(query) ||
      admin.role.toLowerCase().includes(query)
    );
  });
}
