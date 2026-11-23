export * from './data';

/** Simulated network latency for mock responses. */
export function mockDelay<T>(value: T, ms = 350): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}
