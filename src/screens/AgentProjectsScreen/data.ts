import type { AgentProject } from '../../types';

/** "location · handover · payment plan" line under the project name. */
export function projectMeta(p: AgentProject) {
  return [p.location, p.handover, p.paymentPlan].filter(Boolean).join(' · ');
}
