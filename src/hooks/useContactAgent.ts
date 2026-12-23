import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { Linking } from 'react-native';
import { appAlert } from '../components/common/AppAlert';
import { buildMailUrl } from '../components/common/openLink';
import { isValidEmail } from '../utils/validators';
import { useAppDispatch } from '../store/hooks';
import { markContacted } from '../store/slices/savedSlice';
import type { Agent, Property } from '../types';

export type ContactChannel = 'email' | 'call' | 'whatsapp';

/**
 * Opens the device's mail app, phone or WhatsApp directly. Email falls back to
 * the dialer when there is no usable address or mail app; an agent with neither
 * email nor phone gets the in-app enquiry form.
 */
export function useContactAgent() {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  return useCallback(
    async (channel: ContactChannel, agent: Agent, property?: Property) => {
      if (property) {
        dispatch(markContacted(property.id));
      }
      if (channel === 'email') {
        const email = agent.email?.trim() ?? '';
        const phone = (agent.phone ?? '').replace(/[^\d+]/g, '');
        const hasEmail = isValidEmail(email);
        const hasPhone = phone.replace(/\D/g, '').length >= 7;
        if (!hasEmail && !hasPhone) {
          navigation.navigate('ContactAgent', {
            agentId: agent.id,
            propertyId: property?.id,
          });
          return;
        }
        if (hasEmail) {
          const subject = property
            ? `Enquiry: ${property.title}`
            : 'Property enquiry';
          const interest = property ? property.title : 'your properties';
          const body = `Hi ${agent.name},\n\nI'm interested in ${interest}. Please get in touch.\n`;
          try {
            await Linking.openURL(buildMailUrl(email, subject, body));
            return;
          } catch {
            // No mail app: try the dialer below.
          }
        }
        try {
          if (!hasPhone) {
            throw new Error('No phone number');
          }
          await Linking.openURL(`tel:${phone}`);
        } catch {
          appAlert(
            'Unable to contact agent',
            [email, agent.phone].filter(Boolean).join('\n'),
          );
        }
        return;
      }
      const text = property
        ? `Hi ${agent.name}, I'm interested in ${property.title}.`
        : '';
      const url =
        channel === 'call'
          ? `tel:${agent.phone}`
          : `whatsapp://send?phone=${agent.whatsapp}&text=${encodeURIComponent(
              text,
            )}`;
      try {
        await Linking.openURL(url);
      } catch {
        appAlert(
          channel === 'call' ? 'Unable to call' : 'WhatsApp not available',
          channel === 'call'
            ? agent.phone
            : 'Install WhatsApp to message this agent.',
        );
      }
    },
    [dispatch, navigation],
  );
}
