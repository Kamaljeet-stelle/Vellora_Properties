import type { Property } from '../../types';

export type MappedProperty = Property & { latitude: number; longitude: number };

export const DUBAI_REGION = {
  latitude: 25.13,
  longitude: 55.22,
  latitudeDelta: 0.32,
  longitudeDelta: 0.32,
};

export function hasCoordinates(property: Property): property is MappedProperty {
  return property.latitude != null && property.longitude != null;
}
