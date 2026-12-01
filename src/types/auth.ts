import type { UserRole } from './account';

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatarUrl?: string;
  /** Picks the account area: buyer or owner dashboard (website parity). */
  role?: UserRole;
  roleLabel?: string;
  emailVerified?: boolean;
};
