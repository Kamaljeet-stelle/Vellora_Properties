const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** 6950000 -> "6,950,000" */
export function formatNumber(value: number): string {
  return grouped.format(value);
}

/** 1650000 -> "1.65M", 950000 -> "950K" */
export function formatCompactPrice(value: number): string {
  if (value >= 1_000_000) {
    return `${Number((value / 1_000_000).toFixed(2))}M`;
  }
  if (value >= 1_000) {
    return `${Math.round(value / 1_000)}K`;
  }
  return String(value);
}

export function formatCurrency(value: number, currency = 'AED'): string {
  return `${currency} ${formatNumber(value)}`;
}
