import type { Option, ProjectFormFiles, ProjectFormValues } from '../../types';

export const MAX_GALLERY_PICK = 20;
const WEB_ORIGIN = 'https://www.welvorra.com';

export const EMPTY_PROJECT: ProjectFormValues = {
  name: '',
  developerId: undefined,
  locationId: undefined,
  status: 'launched',
  launchPrice: '',
  handover: '',
  paymentPlan: '',
  completionPercent: '',
  bedroomsMin: '',
  bedroomsMax: '',
  unitTypes: [],
  description: '',
  isActive: true,
  isFeatured: false,
};

export const EMPTY_FILES: ProjectFormFiles = { cover: undefined, gallery: [] };

/** App field -> website field name (the key used by 422 errors). */
export const FIELD_NAMES: Record<keyof ProjectFormValues, string> = {
  name: 'name',
  developerId: 'developer_id',
  locationId: 'location_id',
  status: 'status',
  launchPrice: 'launch_price',
  handover: 'handover',
  paymentPlan: 'payment_plan',
  completionPercent: 'completion_percent',
  bedroomsMin: 'bedrooms_min',
  bedroomsMax: 'bedrooms_max',
  unitTypes: 'unit_types',
  description: 'description',
  isActive: 'is_active',
  isFeatured: 'is_featured',
};

export type FieldErrors = Record<string, string>;

/** Shown under the form when a save fails validation (website wording). */
export const NOT_SAVED =
  'The project was not saved. Fix the fields marked in red and try again.';

/** Website options -> sheet options (string values). */
export function toSheetOptions(list: Option<string | number>[]) {
  return list.map(o => ({ value: String(o.value), label: o.label }));
}

export const digits = (t: string) => t.replace(/[^0-9]/g, '');

/** "gallery.0" -> "gallery", "unit_types.1" -> "unit_types", "removed_images.0" -> "gallery". */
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

function outOfRange(value: string, max: number) {
  return value !== '' && !(Number(value) >= 0 && Number(value) <= max);
}

/** Checks the website's form enforces in the browser (required, min/max). */
export function validateProject(v: ProjectFormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!v.name.trim()) {
    errors.name = 'Enter the project name.';
  }
  if (v.locationId == null) {
    errors.location_id = 'Choose a community.';
  }
  if (outOfRange(v.completionPercent, 100)) {
    errors.completion_percent = 'Enter a number from 0 to 100.';
  }
  if (outOfRange(v.bedroomsMin, 20)) {
    errors.bedrooms_min = 'Enter a number from 0 to 20.';
  }
  if (outOfRange(v.bedroomsMax, 20)) {
    errors.bedrooms_max = 'Enter a number from 0 to 20.';
  }
  return errors;
}

/** Brochure links may come back site-relative ("/storage/..."). */
export function absoluteUrl(url: string) {
  return url.startsWith('/') ? `${WEB_ORIGIN}${url}` : url;
}
