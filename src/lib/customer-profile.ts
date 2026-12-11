import type { Customer, CustomerProfile } from '@/types/customer';

export function toCustomerProfile(customer: Customer): CustomerProfile {
  return {
    id: customer.id,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
  };
}
