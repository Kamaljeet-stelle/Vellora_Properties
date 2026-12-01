import { useCallback, useEffect, useRef, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import {
  fetchAgentRequestsService,
  getFieldErrors,
  sendAgentRequestService,
  withdrawAgentRequestService,
} from '../../../services/owner.services';
import { usePagedList } from '../../../hooks';

export type AgentRequestForm = {
  propertyId: string;
  agentId: string;
  phone: string;
  message: string;
};

const EMPTY: AgentRequestForm = {
  propertyId: '',
  agentId: '',
  phone: '',
  message: '',
};

/** "Sell with an Agent": request form + the owner's requests list. */
export function useAgentRequests() {
  const list = usePagedList(
    page => fetchAgentRequestsService(page),
    'agent-requests',
    'Could not load your agent requests.',
  );
  const { meta, reload } = list;
  const [form, setForm] = useState<AgentRequestForm>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [withdrawingId, setWithdrawingId] = useState<string | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    if (meta && !hydrated.current) {
      hydrated.current = true;
      setForm(prev => ({
        ...prev,
        propertyId: meta.defaults.propertyId ?? '',
        agentId: meta.defaults.agentId ?? '',
        phone: meta.defaults.phone ?? '',
      }));
    }
  }, [meta]);

  const setField = useCallback(
    (key: keyof AgentRequestForm, value: string) => {
      setForm(prev => ({ ...prev, [key]: value }));
      const name = {
        propertyId: 'property_id',
        agentId: 'agent_id',
        phone: 'phone',
        message: 'message',
      }[key];
      setErrors(prev => {
        if (!prev[name] && !prev.form) {
          return prev;
        }
        const next = { ...prev };
        delete next[name];
        delete next.form;
        return next;
      });
    },
    [],
  );

  const send = useCallback(async () => {
    if (!form.phone.trim()) {
      setErrors({ phone: 'Enter a phone number.' });
      return;
    }
    setSending(true);
    setErrors({});
    try {
      await sendAgentRequestService({
        propertyId: form.propertyId || undefined,
        agentId: form.agentId || undefined,
        phone: form.phone,
        message: form.message,
      });
      showToast('Request sent. The agent will call you soon.', {
        type: 'success',
      });
      setForm(prev => ({ ...prev, message: '' }));
      reload();
    } catch (e) {
      const fieldErrors = getFieldErrors(e);
      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        showToast(fieldErrors.form ?? 'Please fix the highlighted fields.', {
          type: 'error',
        });
      } else {
        showApiError(e, 'Could not send this request.');
      }
    } finally {
      setSending(false);
    }
  }, [form, reload]);

  const withdraw = useCallback(
    async (id: string) => {
      setWithdrawingId(id);
      try {
        await withdrawAgentRequestService(id);
        showToast('Request withdrawn.', { type: 'success' });
      } catch (e) {
        showApiError(e, 'Could not withdraw this request.');
      } finally {
        setWithdrawingId(null);
        reload();
      }
    },
    [reload],
  );

  return {
    ...list,
    form,
    errors,
    sending,
    withdrawingId,
    setField,
    send,
    withdraw,
  };
}
