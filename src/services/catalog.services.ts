import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type { Agent, Location, Project } from '../types';
import { network } from './axiosConfig';
import { mockAgents, mockDelay, mockLocations, mockProjects } from './mock';

export async function fetchProjectsService(): Promise<Project[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockProjects);
  }
  const data = (await network.get(API_ENDPOINTS.projects)) as {
    items?: Project[];
  };
  return data?.items ?? [];
}

export async function fetchAgentsService(query = ''): Promise<Agent[]> {
  if (USE_MOCK_API) {
    const q = query.trim().toLowerCase();
    return mockDelay(
      mockAgents.filter(
        a =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          a.agency.toLowerCase().includes(q),
      ),
    );
  }
  const data = (await network.get(API_ENDPOINTS.agents, {
    params: { q: query },
  })) as {
    items?: Agent[];
  };
  return data?.items ?? [];
}

export async function fetchAgentService(id: string): Promise<Agent | null> {
  if (USE_MOCK_API) {
    return mockDelay(mockAgents.find(a => a.id === id) ?? null);
  }
  return (await network.get(API_ENDPOINTS.agent(id))) as Agent;
}

/** Synchronous lookup for list rows that only need the agent name. */
export function getAgentSync(id: string): Agent | undefined {
  return mockAgents.find(a => a.id === id);
}

export async function fetchLocationsService(): Promise<Location[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockLocations);
  }
  const data = (await network.get(API_ENDPOINTS.locations)) as {
    items?: Location[];
  };
  return data?.items ?? [];
}

export type EnquiryInput = {
  agentId: string;
  propertyId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

export async function sendEnquiryService(input: EnquiryInput): Promise<void> {
  if (USE_MOCK_API) {
    await mockDelay(null, 600);
    return;
  }
  await network.post(API_ENDPOINTS.enquiries, input);
}
