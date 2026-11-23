import { useCallback, useMemo, useState } from 'react';
import { appAlert } from '../../../components';
import { getApiErrorMessage } from '../../../services/apiError';
import { sendEnquiryService } from '../../../services/catalog.services';
import { useAppSelector } from '../../../store/hooks';
import type { Agent, Property } from '../../../types';
import {
  defaultMessage,
  fullPhone,
  localPhone,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from '../data';

type Options = {
  agent: Agent | null;
  property: Property | null;
  onSent: () => void;
};

/**
 * Enquiry form state. Untouched fields fall back to the signed-in user's
 * details and a default message, so prefills update once data loads.
 */
export function useEnquiryForm({ agent, property, onSent }: Options) {
  const user = useAppSelector(state => state.auth.user);
  const [edits, setEdits] = useState<Partial<EnquiryValues>>({});
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const values = useMemo<EnquiryValues>(
    () => ({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: localPhone(user?.phone),
      message: defaultMessage(agent, property),
      ...edits,
    }),
    [user, agent, property, edits],
  );

  const setField = useCallback((field: EnquiryField, text: string) => {
    setEdits(prev => ({ ...prev, [field]: text }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }, []);

  const submit = async () => {
    const nextErrors = validateEnquiry(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    if (!agent) {
      return;
    }
    setSubmitting(true);
    try {
      await sendEnquiryService({
        agentId: agent.id,
        propertyId: property?.id,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: fullPhone(values.phone),
        message: values.message.trim(),
      });
      appAlert('Enquiry sent', `${agent.name} will get back to you shortly.`);
      onSent();
    } catch (e) {
      appAlert(
        'Unable to send enquiry',
        getApiErrorMessage(e, 'Please try again.'),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return { values, errors, submitting, setField, submit };
}
