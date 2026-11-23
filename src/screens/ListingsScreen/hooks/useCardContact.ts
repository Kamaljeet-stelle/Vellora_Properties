import { useCallback } from 'react';
import { appAlert } from '../../../components';
import { useContactAgent, type ContactChannel } from '../../../hooks';
import { getApiErrorMessage } from '../../../services/apiError';
import {
  fetchAgentService,
  getAgentSync,
} from '../../../services/catalog.services';
import type { Property } from '../../../types';

/** Resolves the listing agent, then calls / WhatsApps / emails them. */
export function useCardContact() {
  const contact = useContactAgent();
  return useCallback(
    async (channel: ContactChannel, property: Property) => {
      try {
        const agent =
          getAgentSync(property.agentId) ??
          (await fetchAgentService(property.agentId));
        if (!agent) {
          appAlert(
            'Agent unavailable',
            'This agent can no longer be contacted.',
          );
          return;
        }
        await contact(channel, agent, property);
      } catch (e) {
        appAlert(
          'Unable to contact agent',
          getApiErrorMessage(e, 'Please try again.'),
        );
      }
    },
    [contact],
  );
}
