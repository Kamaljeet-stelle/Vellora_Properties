import { mockProperties } from '../src/services/mock/data';
import {
  applyFilters,
  countActiveFilters,
  sortProperties,
} from '../src/services/propertyQuery';
import {
  formatCompactPrice,
  formatNumber,
  getInitials,
  isValidEmail,
  monthlyPayment,
  PASSWORD_RULES,
  timeAgo,
} from '../src/utils';

test('formatting helpers', () => {
  expect(formatNumber(6950000)).toBe('6,950,000');
  expect(formatCompactPrice(1650000)).toBe('1.65M');
  expect(formatCompactPrice(950000)).toBe('950K');
  expect(getInitials('Omar Al Nuaimi')).toBe('OA');
  expect(isValidEmail('a@b.co')).toBe(true);
  expect(isValidEmail('nope')).toBe(false);
  const now = Date.parse('2026-11-23T10:00:00Z');
  expect(timeAgo('2026-11-23T09:58:00Z', now)).toBe('2m ago');
  expect(timeAgo('2026-11-23T08:00:00Z', now)).toBe('2h ago');
});

test('password rules', () => {
  const pass = (v: string) => PASSWORD_RULES.every(r => r.test(v));
  expect(pass('abc')).toBe(false);
  expect(pass('abcdefg1!')).toBe(true);
});

test('mortgage monthly payment', () => {
  // 8.5M with 25% down, 25 years at 4.25%.
  const principal = 8500000 * 0.75;
  const monthly = monthlyPayment(principal, 4.25, 25);
  expect(Math.round(monthly)).toBe(34536);
  expect(monthlyPayment(1200, 0, 1)).toBe(100);
});

test('property filters', () => {
  const villas = applyFilters(mockProperties, { propertyTypes: ['villa'] });
  expect(villas.length).toBeGreaterThan(0);
  expect(villas.every(p => p.propertyType === 'villa')).toBe(true);

  const fivePlus = applyFilters(mockProperties, { bedrooms: [5] });
  expect(fivePlus.every(p => (p.bedrooms ?? 0) >= 5)).toBe(true);

  expect(applyFilters(mockProperties, { query: 'Sharjah' })).toHaveLength(0);
  expect(
    applyFilters(mockProperties, { query: 'All of the UAE' }),
  ).toHaveLength(mockProperties.length);

  const sorted = sortProperties(mockProperties, 'price-asc');
  expect(sorted[0].price).toBeLessThanOrEqual(sorted[sorted.length - 1].price);

  expect(countActiveFilters({})).toBe(0);
  expect(
    countActiveFilters({
      propertyTypes: ['villa'],
      minPrice: 1,
      verifiedOnly: true,
    }),
  ).toBe(3);
});
