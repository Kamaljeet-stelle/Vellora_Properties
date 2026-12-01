import type {
  AgentAccountProfile,
  AgentVerificationStatus,
  StatusTag,
} from '../../types';

/** Editable fields of the website's Agent Profile form. */
export type AgentProfileForm = Pick<
  AgentAccountProfile,
  | 'name'
  | 'phone'
  | 'agencyId'
  | 'designation'
  | 'brn'
  | 'whatsapp'
  | 'languages'
  | 'bio'
>;

/** Website 422 field names (plus `form` for a general error). */
export type AgentProfileErrorKey =
  | 'name'
  | 'phone'
  | 'agency_id'
  | 'designation'
  | 'brn'
  | 'whatsapp'
  | 'languages'
  | 'bio'
  | 'avatar'
  | 'form';

export type AgentProfileErrors = Partial<Record<AgentProfileErrorKey, string>>;

/** Which error a form field clears when it changes. */
export const FIELD_ERROR_KEY: Record<keyof AgentProfileForm, AgentProfileErrorKey> =
  {
    name: 'name',
    phone: 'phone',
    agencyId: 'agency_id',
    designation: 'designation',
    brn: 'brn',
    whatsapp: 'whatsapp',
    languages: 'languages',
    bio: 'bio',
  };

const ERROR_KEYS: AgentProfileErrorKey[] = Object.values(FIELD_ERROR_KEY).concat(
  'avatar',
  'form',
);

export function toForm(p: AgentAccountProfile): AgentProfileForm {
  return {
    name: p.name,
    phone: p.phone,
    agencyId: p.agencyId,
    designation: p.designation,
    brn: p.brn,
    whatsapp: p.whatsapp,
    languages: p.languages,
    bio: p.bio,
  };
}

/** Keeps known field errors; "languages.0" style keys count as "languages". */
export function pickProfileErrors(
  server: Record<string, string>,
): AgentProfileErrors {
  const out: AgentProfileErrors = {};
  Object.entries(server).forEach(([key, message]) => {
    const base = key.split('.')[0] as AgentProfileErrorKey;
    if (ERROR_KEYS.includes(base) && !out[base]) {
      out[base] = message;
    }
  });
  return out;
}

export function validateProfile(form: AgentProfileForm): AgentProfileErrors {
  return form.name.trim() ? {} : { name: 'Enter your name.' };
}

/** Header pill (website maps "verified" to the green "published" tone). */
export function verificationPill(status: AgentVerificationStatus): StatusTag {
  if (status === 'verified') {
    return { value: 'published', label: 'Verified' };
  }
  if (status === 'pending') {
    return { value: 'pending', label: 'In review' };
  }
  return { value: 'unverified', label: 'Not verified' };
}
