import type { SellDraft } from '../../../types';
import type { SellErrors } from '../data';

export type StepProps = {
  draft: SellDraft;
  onChange: (changes: Partial<SellDraft>) => void;
  /** Field messages, shown after Continue was pressed on an incomplete step. */
  errors?: SellErrors;
};
