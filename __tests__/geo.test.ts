import { distanceKm, formatDistance } from '../src/utils/geo';

describe('distanceKm', () => {
  it('is 0 for the same point', () => {
    const p = { latitude: 25.2, longitude: 55.27 };
    expect(distanceKm(p, p)).toBe(0);
  });

  it('measures Dubai Marina to Downtown Dubai (~21 km)', () => {
    const marina = { latitude: 25.08, longitude: 55.14 };
    const downtown = { latitude: 25.197, longitude: 55.274 };
    expect(distanceKm(marina, downtown)).toBeGreaterThan(18);
    expect(distanceKm(marina, downtown)).toBeLessThan(21);
  });

  it('measures Dubai to Abu Dhabi (~120 km)', () => {
    const dubai = { latitude: 25.2, longitude: 55.27 };
    const abuDhabi = { latitude: 24.45, longitude: 54.38 };
    expect(Math.round(distanceKm(dubai, abuDhabi) / 10)).toBe(12);
  });
});

describe('formatDistance', () => {
  it('uses metres under 1 km', () => {
    expect(formatDistance(0.347)).toBe('350 m away');
    expect(formatDistance(0.001)).toBe('10 m away');
  });

  it('uses one decimal under 10 km, whole km above', () => {
    expect(formatDistance(4.24)).toBe('4.2 km away');
    expect(formatDistance(23.6)).toBe('24 km away');
  });
});
