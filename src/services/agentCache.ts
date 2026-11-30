import type { Agent } from '../types';

/**
 * Agents seen in API responses, keyed by id. Property cards carry their
 * agent inline, so list rows can show and contact the agent synchronously
 * (getAgentSync) without a request per card.
 */
const agents = new Map<string, Agent>();

export function rememberAgent(agent: Agent | null | undefined) {
  if (!agent?.id) {
    return;
  }
  const known = agents.get(agent.id);
  // Keep richer fields (phone, languages) from a broker profile over card data.
  agents.set(agent.id, known ? { ...agent, ...pickDefined(known) } : agent);
}

export function getCachedAgent(id: string): Agent | undefined {
  return agents.get(id);
}

function pickDefined(agent: Agent): Partial<Agent> {
  return Object.fromEntries(
    Object.entries(agent).filter(
      ([, value]) =>
        value !== undefined &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0) &&
        value !== 0,
    ),
  ) as Partial<Agent>;
}
