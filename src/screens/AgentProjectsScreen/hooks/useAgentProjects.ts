import { useCallback, useState } from 'react';
import { showApiError, showToast } from '../../../components';
import { usePagedList } from '../../../hooks';
import {
  deleteAgentProjectService,
  fetchAgentProjectsService,
} from '../../../services/agent.services';
import type { AgentProject } from '../../../types';

/** Agent "My projects" (/agent/projects): paged list + delete. */
export function useAgentProjects() {
  const list = usePagedList(
    page => fetchAgentProjectsService(page),
    'agent-projects',
    'Could not load your projects.',
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const { reload } = list;

  const remove = useCallback(
    async (project: AgentProject) => {
      setBusyId(project.id);
      try {
        await deleteAgentProjectService(project.id);
        showToast('Project deleted.', { type: 'success' });
      } catch (e) {
        showApiError(e, 'Could not delete this project.');
      } finally {
        setBusyId(null);
        reload();
      }
    },
    [reload],
  );

  return { ...list, busyId, remove };
}
