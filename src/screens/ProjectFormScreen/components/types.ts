import type { ProjectFormOptions, ProjectFormValues } from '../../../types';
import type { FieldErrors } from '../data';
import type { SetProjectField } from '../hooks/useProjectForm';

/** Props shared by the project form's field sections. */
export type ProjectSectionProps = {
  values: ProjectFormValues;
  errors: FieldErrors;
  setField: SetProjectField;
  options: ProjectFormOptions;
};
