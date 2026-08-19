import type { CustomerMatchField, CustomerSearchResult, CustomerWithDevices } from '@/types/customer';
import type { Device } from '@/types/device';

function getDeviceMatchField(device: Device, query: string): CustomerMatchField | null {
  if (device.imei.toLowerCase().includes(query)) {
    return 'imei';
  }

  if (device.iccid.toLowerCase().includes(query)) {
    return 'iccid';
  }

  return null;
}

function getMatchLabel(field: CustomerMatchField, device: Device): string {
  if (field === 'email') {
    return '';
  }

  if (field === 'imei') {
    return `IMEI ${device.imei}`;
  }

  return `ICCID ${device.iccid}`;
}

export function searchCustomers(customers: CustomerWithDevices[], search: string): CustomerSearchResult[] {
  const query = search.trim().toLowerCase();

  if (!query) {
    return customers.map((customer) => ({
      customer,
      visibleDevices: customer.devices,
      matchedBy: null,
      matchLabel: null,
      hasMoreDevices: false,
      totalDeviceCount: customer.devices.length,
    }));
  }

  const results: CustomerSearchResult[] = [];

  for (const customer of customers) {
    const emailMatch = customer.email.toLowerCase().includes(query);

    if (emailMatch) {
      results.push({
        customer,
        visibleDevices: customer.devices,
        matchedBy: 'email',
        matchLabel: customer.email,
        hasMoreDevices: false,
        totalDeviceCount: customer.devices.length,
      });
      continue;
    }

    const matchedDevices = customer.devices.filter(
      (device) => device.imei.toLowerCase().includes(query) || device.iccid.toLowerCase().includes(query)
    );

    if (matchedDevices.length === 0) {
      continue;
    }

    const primaryMatch = matchedDevices[0];
    const matchedBy = getDeviceMatchField(primaryMatch, query) ?? 'imei';

    results.push({
      customer,
      visibleDevices: matchedDevices,
      matchedBy,
      matchLabel: getMatchLabel(matchedBy, primaryMatch),
      hasMoreDevices: matchedDevices.length < customer.devices.length,
      totalDeviceCount: customer.devices.length,
    });
  }

  return results;
}
