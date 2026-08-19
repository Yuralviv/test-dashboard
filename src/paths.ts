export const paths = {
  home: '/',
  auth: { signIn: '/auth/sign-in', signUp: '/auth/sign-up', resetPassword: '/auth/reset-password' },
  dashboard: {
    customers: '/dashboard/customers',
    devices: '/dashboard/devices',
    updates: '/dashboard/updates',
    maps: '/dashboard/maps',
    managers: '/dashboard/managers',
    settings: '/dashboard/settings',
  },
  errors: { notFound: '/errors/not-found' },
} as const;
