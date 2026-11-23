import type { Property } from '../../types';

export type SavedTab = 'properties' | 'searches';

export function tabOptions(propertyCount: number, searchCount: number) {
  return [
    { value: 'properties' as const, label: `Properties (${propertyCount})` },
    { value: 'searches' as const, label: `Searches (${searchCount})` },
  ];
}

/** Properties matching `ids`, in the order they were saved. */
export function pickByIds(all: Property[], ids: string[]): Property[] {
  const byId = new Map(all.map(p => [p.id, p]));
  return ids.map(id => byId.get(id)).filter((p): p is Property => !!p);
}
