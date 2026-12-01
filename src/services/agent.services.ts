import { AGENT_ROUTES } from '../constants/apiConstants';
import type {
  AgentAccountProfile,
  AgentDashboard,
  AgentPerformance,
  AgentProject,
  EditableProject,
  PageList,
  PickedPhoto,
  ProjectFormFiles,
  ProjectFormOptions,
  ProjectFormValues,
} from '../types';
import type { Option } from '../types';
import {
  mapPaginator,
  mapOwnerProperty,
  type ApiOwnerProperty,
  type ApiPaginator,
} from './mappers/accountAreaMapper';
import {
  mapAgentLead,
  mapAgentProfile,
  mapAgentProject,
  mapChecklist,
  mapEditableProject,
  mapPerformance,
  verificationStatus,
  type ApiAgentLead,
  type ApiAgentProfile,
  type ApiAgentProject,
  type ApiChecklist,
  type ApiEditableProject,
  type ApiPerformance,
} from './mappers/agentAreaMapper';
import { getPage, webWrite } from './webRoutes';

/*
 * Agent area = welvorra.com /agent/* pages (no mobile API for them).
 * Listings, the listing form and leads reuse owner.services with area 'agent'.
 */

// React Native's FormData takes { uri, name, type } for files.
const appendFile = (form: FormData, name: string, f: PickedPhoto) =>
  form.append(name, f as unknown as Blob);

// Dashboard

export async function fetchAgentDashboardService(): Promise<AgentDashboard> {
  const p = await getPage<{
    stats?: Partial<AgentDashboard['stats']>;
    recentLeads?: ApiAgentLead[];
    attention?: ApiOwnerProperty[];
    verification?: { status?: string; brn?: string | null; agency?: string | null };
    checklist?: ApiChecklist[];
  }>(AGENT_ROUTES.dashboard);
  const s = p.stats ?? {};
  return {
    stats: {
      active: s.active ?? 0,
      pending: s.pending ?? 0,
      newLeads: s.newLeads ?? 0,
      leadsThisMonth: s.leadsThisMonth ?? 0,
      views: s.views ?? 0,
    },
    recentLeads: (p.recentLeads ?? []).map(mapAgentLead),
    attention: (p.attention ?? []).map(mapOwnerProperty),
    verification: {
      status: verificationStatus(p.verification?.status),
      brn: p.verification?.brn ?? undefined,
      agency: p.verification?.agency ?? undefined,
    },
    checklist: mapChecklist(p.checklist),
  };
}

// Projects

export async function fetchAgentProjectsService(
  page = 1,
): Promise<PageList<AgentProject>> {
  const p = await getPage<{ projects?: ApiPaginator<ApiAgentProject> }>(
    AGENT_ROUTES.projects,
    { page },
  );
  return mapPaginator(p.projects, mapAgentProject);
}

export function deleteAgentProjectService(id: string) {
  return webWrite(AGENT_ROUTES.project(id), { _method: 'DELETE' });
}

/** Form options, plus the project itself when `id` is given (edit). */
export async function fetchProjectFormService(id?: string): Promise<{
  options: ProjectFormOptions;
  project: EditableProject | null;
}> {
  const p = await getPage<{
    options?: Partial<ProjectFormOptions>;
    project?: ApiEditableProject | null;
  }>(id ? AGENT_ROUTES.projectEdit(id) : AGENT_ROUTES.projectCreate);
  const o = p.options ?? {};
  return {
    options: {
      statuses: o.statuses ?? [],
      developers: o.developers ?? [],
      locations: o.locations ?? [],
      unitTypes: o.unitTypes ?? [],
    },
    project: p.project ? mapEditableProject(p.project) : null,
  };
}

/** Create (no id) or update a project, multipart like the website. */
export async function saveProjectService(input: {
  id?: string;
  values: ProjectFormValues;
  files: ProjectFormFiles;
  removedImageIds?: string[];
}): Promise<void> {
  const { id, values: v, files } = input;
  const form = new FormData();
  const put = (name: string, value?: string | number | null) => {
    if (value != null && value !== '') {
      form.append(name, String(value));
    }
  };
  if (id) {
    form.append('_method', 'PUT');
  }
  put('name', v.name.trim());
  put('developer_id', v.developerId);
  put('location_id', v.locationId);
  put('status', v.status);
  put('launch_price', v.launchPrice);
  put('handover', v.handover.trim());
  put('payment_plan', v.paymentPlan.trim());
  put('completion_percent', v.completionPercent);
  put('bedrooms_min', v.bedroomsMin);
  put('bedrooms_max', v.bedroomsMax);
  v.unitTypes.forEach(t => form.append('unit_types[]', t));
  put('description', v.description.trim());
  form.append('is_active', v.isActive ? '1' : '0');
  form.append('is_featured', v.isFeatured ? '1' : '0');
  if (files.cover) {
    appendFile(form, 'cover_image', files.cover);
  }
  if (files.brochure) {
    appendFile(form, 'brochure', files.brochure);
  }
  files.gallery.forEach(f => appendFile(form, 'gallery[]', f));
  (input.removedImageIds ?? []).forEach(i =>
    form.append('removed_images[]', i),
  );
  await webWrite(id ? AGENT_ROUTES.project(id) : AGENT_ROUTES.projects, form);
}

// Performance

export async function fetchAgentPerformanceService(
  period?: string,
): Promise<AgentPerformance> {
  const p = await getPage<ApiPerformance>(AGENT_ROUTES.performance, {
    period,
  });
  return mapPerformance(p);
}

// Agent profile

export async function fetchAgentProfileService(): Promise<{
  profile: AgentAccountProfile;
  agencies: Option[];
  checklist: ReturnType<typeof mapChecklist>;
}> {
  const p = await getPage<{
    profile?: ApiAgentProfile;
    agencies?: { value: number | string; label: string }[];
    checklist?: ApiChecklist[];
  }>(AGENT_ROUTES.profile);
  return {
    profile: mapAgentProfile(p.profile ?? {}),
    agencies: (p.agencies ?? []).map(a => ({
      value: String(a.value),
      label: a.label,
    })),
    checklist: mapChecklist(p.checklist),
  };
}

/** Same as the website's "Save profile": multipart PUT /agent/profile. */
export async function saveAgentProfileService(input: {
  profile: Omit<AgentAccountProfile, 'email' | 'verification' | 'requestedAt' | 'avatarUrl'>;
  avatar?: PickedPhoto;
}): Promise<void> {
  const { profile: v, avatar } = input;
  const form = new FormData();
  form.append('_method', 'PUT');
  form.append('name', v.name.trim());
  form.append('phone', v.phone.trim());
  form.append('agency_id', v.agencyId ?? '');
  form.append('designation', v.designation.trim());
  form.append('brn', v.brn.trim());
  form.append('whatsapp', v.whatsapp.trim());
  // The website sends an empty languages[] first so "none" clears the list.
  form.append('languages[]', '');
  v.languages.forEach(l => form.append('languages[]', l));
  form.append('bio', v.bio.trim());
  if (avatar) {
    appendFile(form, 'avatar', avatar);
  }
  await webWrite(AGENT_ROUTES.profile, form);
}

/** "Request verification" (website: POST /agent/profile/verification). */
export function requestAgentVerificationService() {
  return webWrite(AGENT_ROUTES.verification);
}
