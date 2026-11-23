import { useCallback, useMemo, useState } from 'react';
import { useAppSelector } from '../../../store/hooks';
import type { SellDraft } from '../../../types';
import { REVIEW_STEP, createInitialDraft, isStepValid } from '../data';

/** Draft state, current step and per-step validation for the sell flow. */
export function useSellDraft() {
  const user = useAppSelector(state => state.auth.user);
  const [draft, setDraft] = useState<SellDraft>(() => createInitialDraft(user));
  const [step, setStep] = useState(1);
  const [returnToReview, setReturnToReview] = useState(false);

  const patch = useCallback((changes: Partial<SellDraft>) => {
    setDraft(current => ({ ...current, ...changes }));
  }, []);

  const canContinue = useMemo(() => isStepValid(step, draft), [step, draft]);

  const next = useCallback(() => {
    if (returnToReview) {
      setReturnToReview(false);
      setStep(REVIEW_STEP);
      return;
    }
    setStep(current => Math.min(current + 1, REVIEW_STEP));
  }, [returnToReview]);

  const back = useCallback(() => {
    setReturnToReview(false);
    setStep(current => Math.max(current - 1, 1));
  }, []);

  /** Jump from the review table to a step; Continue then returns to review. */
  const editStep = useCallback((target: number) => {
    setReturnToReview(true);
    setStep(target);
  }, []);

  const reset = useCallback(() => {
    setDraft(createInitialDraft(user));
    setReturnToReview(false);
    setStep(1);
  }, [user]);

  return { draft, patch, step, canContinue, next, back, editStep, reset };
}
