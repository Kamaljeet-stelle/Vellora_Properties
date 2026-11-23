/** Standard amortised monthly payment. */
export function monthlyPayment(
  principal: number,
  annualRatePct: number,
  years: number,
): number {
  const n = years * 12;
  const r = annualRatePct / 100 / 12;
  if (n <= 0) {
    return 0;
  }
  if (r === 0) {
    return principal / n;
  }
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}
