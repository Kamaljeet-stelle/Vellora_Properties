export const API_CONSTANTS = {
  /**
   * Welvorra backend (the docs' server "/" is relative to /backend-api).
   * Mobile endpoints live under /api/mobile; auth routes sit at the root.
   */
  baseUrl: 'https://www.welvorra.com/backend-api',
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

/**
 * Social sign-in switches. Facebook also needs the app id + client token in
 * ios (FACEBOOK_APP_ID / FACEBOOK_CLIENT_TOKEN build settings) and android
 * (gradle.properties); until then the button explains it isn't set up.
 */
export const SOCIAL_AUTH = {
  facebookEnabled: true,
  appleEnabled: true,
  whatsappEnabled: true,
} as const;

export const API_ENDPOINTS = {
  // Auth (website session routes). GET /login issues the XSRF-TOKEN cookie.
  login: '/login',
  register: '/register',
  logout: '/logout',
  forgotPassword: `${M}/forgot-password`,
  magicLink: `${M}/login-link`,
  magicLinkVerify: `${M}/login-link/verify`,
  resetPassword: '/reset-password',
  twoFactorChallenge: '/two-factor-challenge',
  resendVerification: '/email/verification-notification',

  // Not on the backend yet (404 today). The app is built against these paths;
  // see docs/SOCIAL_LOGIN.md for the request/response each one should use.
  socialLogin: `${M}/auth/social`,
  whatsappSendCode: `${M}/auth/whatsapp/send-code`,
  whatsappVerify: `${M}/auth/whatsapp/verify`,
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

/**
 * Owner account area. The mobile API has no owner routes, so these are the
 * website's own pages: GET answers JSON { component, props } when sent with
 * accept: application/json; writes are POSTs with `_method` + X-XSRF-TOKEN.
 */
export const OWNER_ROUTES = {
  dashboard: '/owner/dashboard',
  listings: '/owner/listings',
  listingCreate: '/owner/listings/create',
  listing: (id: string) => `/owner/listings/${id}`,
  listingEdit: (id: string) => `/owner/listings/${id}/edit`,
  listingStatus: (id: string) => `/owner/listings/${id}/status`,
  enquiries: '/owner/enquiries',
  enquiry: (id: string) => `/owner/enquiries/${id}`,
  agentRequests: '/owner/agent-requests',
  agentRequest: (id: string) => `/owner/agent-requests/${id}`,
} as const;

/** Listing + lead pages shared by owners and agents, under /owner or /agent. */
export function listingAreaRoutes(area: 'owner' | 'agent') {
  const base = `/${area}`;
  // Owners call leads "enquiries"; agents call them "leads".
  const leads = area === 'owner' ? `${base}/enquiries` : `${base}/leads`;
  return {
    listings: `${base}/listings`,
    listingCreate: `${base}/listings/create`,
    listing: (id: string) => `${base}/listings/${id}`,
    listingEdit: (id: string) => `${base}/listings/${id}/edit`,
    listingStatus: (id: string) => `${base}/listings/${id}/status`,
    leads,
    lead: (id: string) => `${leads}/${id}`,
  };
}

/** Agent-only website pages (dashboard, projects, performance, profile). */
export const AGENT_ROUTES = {
  dashboard: '/agent/dashboard',
  projects: '/agent/projects',
  projectCreate: '/agent/projects/create',
  project: (id: string) => `/agent/projects/${id}`,
  projectEdit: (id: string) => `/agent/projects/${id}/edit`,
  performance: '/agent/performance', // ?period=30d|90d|12m...
  profile: '/agent/profile', // GET page, POST multipart _method=PUT
  verification: '/agent/profile/verification', // POST request verification
} as const;

/** Buyer website pages, for data the mobile API leaves out. */
export const BUYER_ROUTES = {
  /** props.recommended = "Recommended for you" / "New for your searches". */
  dashboard: '/buyer/dashboard',
  /** props.currencies carries exchange-rate labels. */
  preferences: '/buyer/preferences',
} as const;

/**
 * Account settings (welvorra.com /settings/*) and Laravel Fortify's 2FA routes.
 * 2FA routes answer 423 until the password is confirmed (confirmPassword).
 */
export const SETTINGS_ROUTES = {
  profile: '/settings/profile', // GET page, PATCH name/email, DELETE account
  password: '/settings/password', // PUT current_password, password, password_confirmation
  confirmPassword: '/user/confirm-password', // POST password
  confirmedPasswordStatus: '/user/confirmed-password-status',
  twoFactor: '/user/two-factor-authentication', // POST enable, DELETE disable
  twoFactorConfirm: '/user/confirmed-two-factor-authentication', // POST code
  twoFactorQr: '/user/two-factor-qr-code', // GET { svg, url }
  twoFactorSecret: '/user/two-factor-secret-key', // GET { secretKey }
  recoveryCodes: '/user/two-factor-recovery-codes', // GET list, POST regenerate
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
