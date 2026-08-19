export function formatOptionalString(value: string | undefined): string {
  return value ?? '—';
}

export function formatOptionalPercent(value: number | undefined): string {
  return value === undefined ? '—' : `${value}%`;
}

export function formatOptionalBoolean(value: boolean | undefined): string {
  if (value === undefined) {
    return '—';
  }

  return value ? 'Yes' : 'No';
}

export function formatOptionalCoordinate(value: number | undefined): string {
  return value === undefined ? '—' : value.toFixed(6);
}
