import type { Property } from '../../types';

/** Shape returned by the backend. Adjust field names once the API is final. */
export type ApiProperty = Omit<Property, 'id'> & { id: string | number };

export function mapApiProperty(api: ApiProperty): Property {
  return {
    ...api,
    id: String(api.id),
    images: api.images ?? [],
    amenities: api.amenities ?? [],
    currency: api.currency ?? 'AED',
  };
}
