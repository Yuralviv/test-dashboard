import type { Customer, CustomerProfile } from '@/types/customer';
import { getCountryById } from '@/lib/countries';

export function toCustomerProfile(customer: Customer): CustomerProfile {
  const country = getCountryById(customer.id_country);

  return {
    id: customer.id,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    phoneNumber: customer.phoneNumber,
    id_country: customer.id_country,
    countryName: country?.countryFull,
    countryShort: country?.countryShort,
  };
}
