import type { Customer, CustomerProfile } from '@/types/customer';

export const MOCK_CUSTOMER_PROFILES: Record<string, CustomerProfile> = {
  'john.smith@motocaddy.com': {
    id: 'cust-john',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@motocaddy.com',
    phoneNumber: '+44 7700 900123',
    address: '14 Fairway Lane',
    address2: 'Unit 2',
    city: 'London',
    postalCode: 'SW1A 1AA',
    id_country: 826,
    countryName: 'United Kingdom',
    countryShort: 'GB',
    id_state: 1,
    stateName: 'England',
  },
  'anna.k@example.com': {
    id: 'cust-anna',
    firstName: 'Anna',
    lastName: 'Kovalenko',
    email: 'anna.k@example.com',
    phoneNumber: '+380 67 123 4567',
    address: '12 Khreshchatyk St',
    address2: 'Office 4B',
    city: 'Kyiv',
    postalCode: '01001',
    id_country: 804,
    countryName: 'Ukraine',
    countryShort: 'UA',
    id_state: 26,
    stateName: 'Kyiv City',
  },
  'd.williams@golfclub.co.uk': {
    id: 'cust-david',
    firstName: 'David',
    lastName: 'Williams',
    email: 'd.williams@golfclub.co.uk',
    phoneNumber: '+44 161 496 0000',
    address: 'Golf Club Road',
    address2: 'Pro Shop',
    city: 'Manchester',
    postalCode: 'M20 2WA',
    id_country: 826,
    countryName: 'United Kingdom',
    countryShort: 'GB',
    id_state: 1,
    stateName: 'England',
  },
  'maria.lopez@motocaddy.es': {
    id: 'cust-maria',
    firstName: 'Maria',
    lastName: 'Lopez',
    email: 'maria.lopez@motocaddy.es',
    phoneNumber: '+34 612 345 678',
    address: 'Carrer de la Mar 8',
    address2: 'Planta 3',
    city: 'Barcelona',
    postalCode: '08003',
    id_country: 724,
    countryName: 'Spain',
    countryShort: 'ES',
    id_state: 9,
    stateName: 'Catalonia',
  },
};

const FALLBACK_PROFILE: Omit<CustomerProfile, 'id' | 'firstName' | 'lastName' | 'email'> = {
  phoneNumber: '+44 7700 000000',
  address: '42 Demo Street',
  address2: 'Suite 100',
  city: 'Edinburgh',
  postalCode: 'EH1 1AA',
  id_country: 826,
  countryName: 'United Kingdom',
  countryShort: 'GB',
  id_state: 2,
  stateName: 'Scotland',
};

export function getMockCustomerProfile(customer: Customer): CustomerProfile {
  const byEmail = MOCK_CUSTOMER_PROFILES[customer.email.toLowerCase()];

  if (byEmail) {
    return {
      ...byEmail,
      id: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
    };
  }

  return {
    ...FALLBACK_PROFILE,
    id: customer.id,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
  };
}
