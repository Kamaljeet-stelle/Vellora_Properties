export const API_CONSTANTS = {
  baseUrl: 'https://api.vellora.example.com',
  timeoutMs: 30000,
} as const;

/**
 * true = services return local sample data (src/services/mock) so the app is
 * fully usable before the backend exists. Set false once endpoints are live.
 */
export const USE_MOCK_API = true;

export const API_ENDPOINTS = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  magicLink: '/api/auth/magic-link',
  forgotPassword: '/api/auth/forgot-password',
  properties: '/api/properties',
  property: (id: string) => `/api/properties/${id}`,
  projects: '/api/projects',
  agents: '/api/agents',
  agent: (id: string) => `/api/agents/${id}`,
  locations: '/api/locations',
  enquiries: '/api/enquiries',
  listings: '/api/listings',
  myListings: '/api/me/listings',
  notifications: '/api/me/notifications',
  profile: '/api/me',
} as const;

export const API_STORAGE_KEYS = {
  accessToken: '@vellora/accessToken',
} as const;
