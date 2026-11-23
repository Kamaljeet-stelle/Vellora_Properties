import type { Property } from '../../types';

/** Properties matching `ids`, most recently contacted first. */
export function pickByIds(all: Property[], ids: string[]): Property[] {
  const byId = new Map(all.map(p => [p.id, p]));
  return ids.map(id => byId.get(id)).filter((p): p is Property => !!p);
}
