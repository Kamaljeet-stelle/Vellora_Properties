export const API_CONSTANTS = {
  /**
   * Welvorra backend (the docs' server "/" is relative to /backend-api).
   * Mobile endpoints live under /api/mobile; auth routes sit at the root.
   */
  baseUrl: 'https://www.welvorra.com',
  timeoutMs: 30000,
} as const;

/**
 * true = catalogue services return local sample data (src/services/mock).
 * The Welvorra mobile API is live, so this is false.
 */
export const USE_MOCK_API = false;

/**
 * true = sign-in/sign-up are faked locally and account endpoints return local
 * data. The API now documents the website's cookie auth (POST /login etc.),
 * so this is false.
 */
export const USE_MOCK_AUTH = false;

const M = '/api/mobile';

export const API_ENDPOINTS = {
  // Auth (website session routes). GET /login issues the XSRF-TOKEN cookie.
  login: '/login',
  register: '/register',
  logout: '/logout',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  twoFactorChallenge: '/two-factor-challenge',
  resendVerification: '/email/verification-notification',

  // Not in the mobile API docs: placeholders until the backend exposes them.
  magicLink: '/magic-link',
  myListings: `${M}/me/listings`,

  // Home & properties
  home: `${M}/home`,
  properties: `${M}/properties`,
  property: (slug: string) => `${M}/properties/${slug}`,
  propertyEnquire: (slug: string) => `${M}/properties/${slug}/enquire`,
  searchOptions: `${M}/search/options`,
  searchAssist: `${M}/search/assist`,
  searchCurated: (slug: string) => `${M}/search/curated/${slug}`,

  // Projects & developers
  projects: `${M}/projects`,
  project: (slug: string) => `${M}/projects/${slug}`,
  projectInterest: (slug: string) => `${M}/projects/${slug}/interest`,
  developers: `${M}/developers`,
  developer: (slug: string) => `${M}/developers/${slug}`,

  // Brokers
  brokers: `${M}/brokers`,
  broker: (slug: string) => `${M}/brokers/${slug}`,

  // Content
  guides: `${M}/guides`,
  guide: (slug: string) => `${M}/guides/${slug}`,
  awards: `${M}/awards`,
  floorPlans: `${M}/floor-plans`,
  marketTrends: `${M}/market/trends`,
  page: (slug: string) => `${M}/pages/${slug}`,
  contact: `${M}/contact`,
  sell: `${M}/sell`,

  // Account (needs the welvorra-session cookie)
  me: `${M}/me`,
  dashboard: `${M}/dashboard`,
  enquiries: `${M}/enquiries`,
  favourites: `${M}/favourites`,
  favourite: (slug: string) => `${M}/favourites/${slug}`,
  notifications: `${M}/notifications`,
  notificationsReadAll: `${M}/notifications/read-all`,
  notification: (id: string) => `${M}/notifications/${id}`,
  notificationRead: (id: string) => `${M}/notifications/${id}/read`,
  preferences: `${M}/preferences`,
  preferencesAlerts: `${M}/preferences/alerts`,
  savedSearches: `${M}/saved-searches`,
  savedSearch: (id: string) => `${M}/saved-searches/${id}`,
} as const;

/** CMS page slugs served by GET /api/mobile/pages/{slug}. */
export const PAGE_SLUGS = {
  terms: 'terms-and-conditions',
  privacy: 'privacy-policy',
  cookies: 'cookie-policy',
} as const;

/** The API always returns 24 properties per page. */
export const PAGE_SIZE = 24;

export const API_STORAGE_KEYS = {
  accessToken: '@vellora/accessToken',
} as const;
