export function formatNumber(value: number | string | null | undefined): string {
  const num = typeof value === 'string' ? Number(value) : value ?? 0
  if (isNaN(Number(num))) return '—'
  return num.toLocaleString()
}

export function formatMoney(
  value: number | string | null | undefined,
  currency = 'USD'
): string {
  const num = typeof value === 'string' ? Number(value) : value
  if (num == null || isNaN(Number(num))) return '—'
  return num.toLocaleString(undefined, { style: 'currency', currency })
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  return isNaN(date.getTime()) ? '—' : date.toLocaleDateString()
}

export function formatPercentage(value: number, decimals = 2): string {
  if (isNaN(value)) return '—'
  return `${value.toFixed(decimals)}%`
}
