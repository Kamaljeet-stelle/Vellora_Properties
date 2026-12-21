import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { Linking } from 'react-native';
import { appAlert } from '../components/common/AppAlert';
import { openEmail } from '../components/common/openLink';
import { isValidEmail } from '../utils/validators';
import { useAppDispatch } from '../store/hooks';
import { markContacted } from '../store/slices/savedSlice';
import type { Agent, Property } from '../types';

export type ContactChannel = 'email' | 'call' | 'whatsapp';

/**
 * Opens the device's mail app, phone or WhatsApp directly. Only an agent
 * without a usable email address falls back to the in-app enquiry form.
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
        if (isValidEmail(agent.email?.trim() ?? '')) {
          openEmail(
            agent.email,
            property ? `Enquiry: ${property.title}` : 'Property enquiry',
            property
              ? `Hi ${agent.name},\n\nI'm interested in ${property.title}. Please get in touch.\n`
              : `Hi ${agent.name},\n\nI'm interested in your properties. Please get in touch.\n`,
          );
          return;
        }
        navigation.navigate('ContactAgent', {
          agentId: agent.id,
          propertyId: property?.id,
        });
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
