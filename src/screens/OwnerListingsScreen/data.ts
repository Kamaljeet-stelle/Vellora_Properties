import type { ListingAction } from '../../types';

/** Button text for each row action (website `u_`). */
export const ACTION_LABELS: Record<ListingAction, string> = {
  submit: 'Submit for review',
  withdraw: 'Move to draft',
  sold: 'Mark as sold',
  rented: 'Mark as rented',
  relist: 'Relist',
};

/** Toast after a successful action. */
export const ACTION_DONE: Record<ListingAction, string> = {
  submit: 'Sent for review.',
  withdraw: 'Moved to draft.',
  sold: 'Marked as sold.',
  rented: 'Marked as rented.',
  relist: 'Listing relisted.',
};

