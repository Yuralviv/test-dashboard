import type {
  ApiCustomerSearchResult,
  CustomerSearchResult,
  CustomerWithDevices,
} from '@/types/customer';

export function mapListCustomerToResult(customer: CustomerWithDevices): CustomerSearchResult {
  return {
    customer,
    visibleDevices: customer.devices,
    matchedBy: null,
    matchLabel: null,
    hasMoreDevices: false,
    totalDeviceCount: customer.devices.length,
  };
}

export function mapSearchResultToUi(item: ApiCustomerSearchResult): CustomerSearchResult {
  const customer: CustomerWithDevices = {
    id: item.customer.id,
    firstName: item.customer.firstName,
    lastName: item.customer.lastName,
    email: item.customer.email,
    phoneNumber: item.customer.phoneNumber,
    id_country: item.customer.id_country,
    devices: item.devices,
  };

  const totalDeviceCount = item.customer.deviceCount;
  const hasMoreDevices = item.matchedBy !== 'email' && item.devices.length < totalDeviceCount;

  let matchLabel: string | null = null;

  if (item.matchedBy === 'email') {
    matchLabel = item.customer.email;
  } else if (item.devices[0]) {
    matchLabel = item.matchedBy === 'imei' ? `IMEI ${item.devices[0].imei}` : `ICCID ${item.devices[0].iccid}`;
  }

  return {
    customer,
    visibleDevices: item.devices,
    matchedBy: item.matchedBy,
    matchLabel,
    hasMoreDevices,
    totalDeviceCount,
  };
}
