export const paths = {
  home: '/',
  auth: { signIn: '/auth/sign-in' },
  dashboard: {
    customers: '/dashboard/customers',
    devices: '/dashboard/devices',
    maps: '/dashboard/maps',
    managers: '/dashboard/managers',
    settings: '/dashboard/settings',
  },
  errors: { notFound: '/errors/not-found' },
} as const;
