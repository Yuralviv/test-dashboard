import type { Customer, CustomerProfile } from '@/types/customer';

import { getMockCustomerProfile } from '@/lib/mock/customer-profiles';

export function toCustomerProfile(customer: Customer): CustomerProfile {
  return getMockCustomerProfile(customer);
}
