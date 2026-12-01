import type { AuthUser, UserRole } from '../../types';

export type ApiUser = {
  id: string | number;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  avatar?: string | null;
  avatar_url?: string;
  profile_photo_url?: string;
  role?: string;
  role_label?: string;
  email_verified?: boolean;
  email_verified_at?: string | null;
};

const ROLES: UserRole[] = ['buyer', 'owner', 'agent', 'admin'];

export function mapApiUser(api: ApiUser): AuthUser {
  const name =
    api.name ?? [api.firstName, api.lastName].filter(Boolean).join(' ');
  const role = ROLES.find(r => r === api.role);
  return {
    id: String(api.id),
    email: api.email,
    name: name || api.email,
    phone: api.phone ?? undefined,
    avatarUrl:
      api.avatar ?? api.avatar_url ?? api.profile_photo_url ?? undefined,
    role,
    roleLabel: api.role_label,
    emailVerified:
      api.email_verified ??
      (api.email_verified_at !== undefined
        ? !!api.email_verified_at
        : undefined),
  };
}
