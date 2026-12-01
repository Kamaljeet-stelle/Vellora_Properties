import type {
  ListingFormPhotos,
  ListingFormValues,
  Option,
} from '../../types';

export const MIN_DESCRIPTION = 30;
export { MAX_PHOTO_BYTES } from '../../hooks/useImagePicker';
export const MAX_GALLERY_PICK = 20;

export const EMPTY_VALUES: ListingFormValues = {
  title: '',
  description: '',
  propertyTypeId: undefined,
  locationId: undefined,
  price: '',
  completionStatus: 'ready',
  address: '',
  permitNumber: '',
  bedrooms: '',
  bathrooms: '',
  areaSqft: '',
  furnishing: '',
  amenities: [],
  saleType: '',
  projectId: undefined,
  handover: '',
  paymentPlan: '',
  serviceCharge: '',
  videoUrl: '',
  latitude: '',
  longitude: '',
  isDistressed: false,
};

export const EMPTY_PHOTOS: ListingFormPhotos = {
  cover: undefined,
  floorPlan: undefined,
  gallery: [],
  removedImageIds: [],
};

/** App field -> website field name (the key used by 422 errors). */
export const FIELD_NAMES: Record<keyof ListingFormValues, string> = {
  title: 'title',
  description: 'description',
  propertyTypeId: 'property_type_id',
  locationId: 'location_id',
  price: 'price',
  completionStatus: 'completion_status',
  address: 'address',
  permitNumber: 'permit_number',
  bedrooms: 'bedrooms',
  bathrooms: 'bathrooms',
  areaSqft: 'area_sqft',
  furnishing: 'furnishing',
  amenities: 'amenities',
  saleType: 'sale_type',
  projectId: 'project_id',
  handover: 'handover',
  paymentPlan: 'payment_plan',
  serviceCharge: 'service_charge',
  videoUrl: 'video_url',
  latitude: 'latitude',
  longitude: 'longitude',
  isDistressed: 'is_distressed',
};

export type FieldErrors = Record<string, string>;

/** Website options -> sheet options (string values). */
export function toSheetOptions(list: Option<string | number>[]) {
  return list.map(o => ({ value: String(o.value), label: o.label }));
}

/** Text length of the description without HTML tags (website check). */
export function plainTextLength(html: string) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim().length;
}

/** "gallery.0" -> "gallery", "amenities.2" -> "amenities", "removed_images.0" -> "gallery". */
export function normalizeFieldErrors(errors: FieldErrors): FieldErrors {
  const out: FieldErrors = {};
  Object.entries(errors).forEach(([key, message]) => {
    let name = key.split('.')[0];
    if (name === 'removed_images') {
      name = 'gallery';
    }
    if (!out[name]) {
      out[name] = message;
    }
  });
  return out;
}

/** Checks the website enforces in the browser before posting. */
export function validateListing(v: ListingFormValues): FieldErrors {
  const errors: FieldErrors = {};
  const required = 'This field is required.';
  if (!v.title.trim()) {
    errors.title = required;
  }
  if (plainTextLength(v.description) < MIN_DESCRIPTION) {
    errors.description = 'Write at least 30 characters.';
  }
  if (v.propertyTypeId == null) {
    errors.property_type_id = 'Select a property type.';
  }
  if (v.locationId == null) {
    errors.location_id = 'Select a location.';
  }
  if (!(Number(v.price) >= 1)) {
    errors.price = 'Enter a price.';
  }
  if (!v.completionStatus) {
    errors.completion_status = required;
  }
  return errors;
}
