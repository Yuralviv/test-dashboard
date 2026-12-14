export const queryKeys = {
  devices: {
    all: ['devices'] as const,
    list: () => [...queryKeys.devices.all, 'list'] as const,
    messages: (imei: string) => [...queryKeys.devices.all, 'messages', imei] as const,
  },
  customers: {
    all: ['customers'] as const,
    list: (page: number, limit: number) => [...queryKeys.customers.all, 'list', page, limit] as const,
    search: (query: string) => [...queryKeys.customers.all, 'search', query] as const,
  },
  admins: {
    all: ['admins'] as const,
    list: () => [...queryKeys.admins.all, 'list'] as const,
  },
};
