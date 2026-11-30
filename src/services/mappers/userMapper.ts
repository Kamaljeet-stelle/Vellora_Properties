import type { AuthUser } from '../../types';

export type ApiUser = {
  id: string | number;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  avatar_url?: string;
  profile_photo_url?: string;
};

export function mapApiUser(api: ApiUser): AuthUser {
  const name =
    api.name ?? [api.firstName, api.lastName].filter(Boolean).join(' ');
  return {
    id: String(api.id),
    email: api.email,
    name: name || api.email,
    phone: api.phone,
    avatarUrl: api.avatar ?? api.avatar_url ?? api.profile_photo_url,
  };
}
