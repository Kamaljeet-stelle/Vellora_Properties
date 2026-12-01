import { useCallback, useMemo, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { useAsyncData, useImagePicker, useRefreshOnFocus } from '../../../hooks';
import {
  fetchAgentProfileService,
  requestAgentVerificationService,
  saveAgentProfileService,
} from '../../../services/agent.services';
import { getFieldErrors } from '../../../services/webRoutes';
import type { PickedPhoto } from '../../../types';
import {
  FIELD_ERROR_KEY,
  pickProfileErrors,
  toForm,
  validateProfile,
  type AgentProfileErrors,
  type AgentProfileForm,
} from '../data';

type Busy = 'save' | 'verify' | null;
type Draft = { key: string; values: Partial<AgentProfileForm> };

/**
 * Loads /agent/profile and holds the form. Edits are kept per loaded profile
 * (like the website's keyed form), so a reload after saving resets them.
 */
export function useAgentProfile() {
  const { data, loading, refreshing, error, refresh } = useAsyncData(
    fetchAgentProfileService,
    '',
    'Could not load your agent profile.',
  );
  useRefreshOnFocus(refresh);
  const pickImages = useImagePicker();

  const loadedKey = useMemo(() => JSON.stringify(data?.profile ?? null), [data]);
  const [draft, setDraft] = useState<Draft>({ key: '', values: {} });
  const [avatar, setAvatar] = useState<PickedPhoto>();
  const [errors, setErrors] = useState<AgentProfileErrors>({});
  const [busy, setBusy] = useState<Busy>(null);

  const form = useMemo<AgentProfileForm | null>(() => {
    if (!data) {
      return null;
    }
    const edits = draft.key === loadedKey ? draft.values : {};
    return { ...toForm(data.profile), ...edits };
  }, [data, draft, loadedKey]);

  const setField = useCallback(
    <K extends keyof AgentProfileForm>(key: K, value: AgentProfileForm[K]) => {
      setDraft(d => ({
        key: loadedKey,
        values: { ...(d.key === loadedKey ? d.values : {}), [key]: value },
      }));
      setErrors(e => ({ ...e, [FIELD_ERROR_KEY[key]]: undefined, form: undefined }));
    },
    [loadedKey],
  );

  const toggleLanguage = useCallback(
    (language: string) => {
      if (!form) {
        return;
      }
      const has = form.languages.includes(language);
      setField(
        'languages',
        has
          ? form.languages.filter(l => l !== language)
          : [...form.languages, language],
      );
    },
    [form, setField],
  );

  const pickAvatar = useCallback(async () => {
    const [photo] = await pickImages(1);
    if (photo) {
      setAvatar(photo);
      setErrors(e => ({ ...e, avatar: undefined }));
    }
  }, [pickImages]);

  const save = useCallback(async () => {
    if (!form || busy) {
      return;
    }
    const found = validateProfile(form);
    setErrors(found);
    if (Object.keys(found).length) {
      return;
    }
    setBusy('save');
    try {
      await saveAgentProfileService({ profile: form, avatar });
      setAvatar(undefined);
      showToast('Your agent profile has been saved.', {
        type: 'success',
        title: 'Profile saved',
      });
      refresh();
    } catch (e) {
      const server = pickProfileErrors(getFieldErrors(e));
      if (Object.keys(server).length) {
        setErrors(server);
      } else {
        showApiError(e, 'Could not save your profile.', 'Save failed');
      }
    } finally {
      setBusy(null);
    }
  }, [avatar, busy, form, refresh]);

  const requestVerification = useCallback(async () => {
    if (busy) {
      return;
    }
    setBusy('verify');
    try {
      await requestAgentVerificationService();
      showToast("We'll check your BRN with RERA.", {
        type: 'success',
        title: 'Verification requested',
      });
      refresh();
    } catch (e) {
      showApiError(
        e,
        'Could not request verification. Please try again later.',
        'Request failed',
      );
    } finally {
      setBusy(null);
    }
  }, [busy, refresh]);

  return {
    data,
    loading,
    refreshing,
    error,
    refresh,
    form,
    errors,
    avatar,
    busy,
    setField,
    toggleLanguage,
    pickAvatar,
    save,
    requestVerification,
  };
}
