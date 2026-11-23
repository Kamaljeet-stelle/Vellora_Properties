import type { SellDraft } from '../../../types';

export type StepProps = {
  draft: SellDraft;
  onChange: (changes: Partial<SellDraft>) => void;
};
