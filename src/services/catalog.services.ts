import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type {
  Agent,
  Developer,
  Location,
  Paginated,
  Project,
  Property,
} from '../types';
import { getCachedAgent, rememberAgent } from './agentCache';
import { network } from './axiosConfig';
import {
  isListingAgentId,
  mapApiBroker,
  type ApiBroker,
} from './mappers/agentMapper';
import {
  mapApiDeveloper,
  mapApiProject,
  mapOptionLocation,
  type ApiDeveloper,
  type ApiProject,
} from './mappers/catalogMapper';
import {
  mapApiPropertyCard,
  type ApiPropertyCard,
} from './mappers/propertyMapper';
import { mockAgents, mockDelay, mockLocations, mockProjects } from './mock';
import { fetchSearchOptionsService } from './property.services';

type ApiMeta = { current_page: number; last_page: number; total: number };

function paginated<A, T>(
  data: { data?: A[]; meta?: ApiMeta } | undefined,
  map: (api: A) => T,
): Paginated<T> {
  const items = (data?.data ?? []).map(map);
  return {
    items,
    page: data?.meta?.current_page ?? 1,
    lastPage: data?.meta?.last_page ?? 1,
    total: data?.meta?.total ?? items.length,
  };
}

// Projects

export type ProjectQuery = {
  q?: string;
  emirate?: string;
  location?: string;
  developer?: string;
  completion?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
};

export async function fetchProjectPageService(
  query: ProjectQuery = {},
): Promise<Paginated<Project>> {
  if (USE_MOCK_API) {
    return mockDelay({
      items: mockProjects,
      page: 1,
      lastPage: 1,
      total: mockProjects.length,
    });
  }
  const data = (await network.get(API_ENDPOINTS.projects, {
    params: {
      q: query.q,
      emirate: query.emirate,
      location: query.location,
      developer: query.developer,
      completion: query.completion,
      min_price: query.minPrice,
      max_price: query.maxPrice,
      page: query.page,
    },
  })) as { data?: ApiProject[]; meta?: ApiMeta };
  return paginated(data, p => mapApiProject(p));
}

export async function fetchProjectsService(): Promise<Project[]> {
  return (await fetchProjectPageService()).items;
}

/** Project with its listed units. */
export async function fetchProjectService(
  slug: string,
): Promise<{ project: Project; units: Property[] } | null> {
  if (USE_MOCK_API) {
    const project = mockProjects.find(p => p.id === slug);
    return mockDelay(project ? { project, units: [] } : null);
  }
  const data = (await network.get(API_ENDPOINTS.project(slug))) as {
    data?: ApiProject;
    units?: ApiPropertyCard[];
  };
  if (!data?.data) {
    return null;
  }
  const units = (data.units ?? []).map(mapApiPropertyCard);
  return { project: mapApiProject(data.data, units.length), units };
}

export type EnquiryContact = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
};

export async function registerProjectInterestService(
  slug: string,
  contact: EnquiryContact,
): Promise<void> {
  if (USE_MOCK_API) {
    await mockDelay(null, 600);
    return;
  }
  await network.post(API_ENDPOINTS.projectInterest(slug), contact);
}

// Developers

export async function fetchDevelopersService(
  q = '',
  page = 1,
): Promise<Paginated<Developer>> {
  const data = (await network.get(API_ENDPOINTS.developers, {
    params: { q: q.trim() || undefined, page },
  })) as { data?: ApiDeveloper[]; meta?: ApiMeta };
  return paginated(data, mapApiDeveloper);
}

export async function fetchDeveloperService(
  slug: string,
): Promise<{ developer: Developer; projects: Project[] } | null> {
  const data = (await network.get(API_ENDPOINTS.developer(slug))) as {
    data?: ApiDeveloper;
    projects?: ApiProject[];
  };
  if (!data?.data) {
    return null;
  }
  const projects = (data.projects ?? []).map(p => mapApiProject(p));
  return {
    developer: {
      ...mapApiDeveloper(data.data),
      projectCount: projects.length,
    },
    projects,
  };
}

// Agents (brokers)

export type BrokerQuery = { language?: string; emirate?: string; page?: number };

export async function fetchAgentsService(
  query = '',
  filters: BrokerQuery = {},
): Promise<Agent[]> {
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
  const data = (await network.get(API_ENDPOINTS.brokers, {
    params: { q: query.trim() || undefined, ...filters },
  })) as { data?: ApiBroker[] };
  const agents = (data?.data ?? []).map(mapApiBroker);
  agents.forEach(rememberAgent);
  return agents;
}

export async function fetchAgentService(id: string): Promise<Agent | null> {
  if (USE_MOCK_API) {
    return mockDelay(mockAgents.find(a => a.id === id) ?? null);
  }
  if (isListingAgentId(id)) {
    return getCachedAgent(id) ?? null;
  }
  const data = (await network.get(API_ENDPOINTS.broker(id))) as {
    agent?: ApiBroker;
  };
  if (!data?.agent) {
    return null;
  }
  const agent = mapApiBroker(data.agent);
  rememberAgent(agent);
  return agent;
}

/** Synchronous lookup for list rows: agents seen in earlier responses. */
export function getAgentSync(id: string): Agent | undefined {
  if (USE_MOCK_API) {
    return mockAgents.find(a => a.id === id);
  }
  return getCachedAgent(id);
}

// Locations

/** Every searchable location (emirates, communities, buildings). */
export async function fetchLocationsService(): Promise<Location[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockLocations);
  }
  const options = await fetchSearchOptionsService();
  return options.locations.map(mapOptionLocation);
}

// Enquiries

export type EnquiryInput = {
  agentId: string;
  propertyId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

/**
 * With a property: POST /properties/{slug}/enquire (routed to its agent).
 * Without one (agent profile): POST /contact, naming the agent.
 */
export async function sendEnquiryService(input: EnquiryInput): Promise<void> {
  if (USE_MOCK_API) {
    await mockDelay(null, 600);
    return;
  }
  const contact = {
    name: input.name,
    email: input.email,
    phone: input.phone || undefined,
    message: input.message,
  };
  if (input.propertyId) {
    await network.post(API_ENDPOINTS.propertyEnquire(input.propertyId), contact);
    return;
  }
  const agent = getAgentSync(input.agentId);
  await network.post(API_ENDPOINTS.contact, {
    ...contact,
    message: agent
      ? `Enquiry for agent ${agent.name}:\n${input.message}`
      : input.message,
  });
}
