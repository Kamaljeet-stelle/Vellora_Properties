import type { ListingFormOptions, ListingFormValues } from '../../../types';
import type { FieldErrors } from '../data';
import type { SetListingField } from '../hooks/useListingForm';

/** Props shared by the form's field sections. */
export type SectionProps = {
  values: ListingFormValues;
  errors: FieldErrors;
  setField: SetListingField;
  options: ListingFormOptions;
};
