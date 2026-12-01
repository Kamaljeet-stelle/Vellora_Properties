import { SETTINGS_ROUTES } from '../constants/apiConstants';
import { getXsrfToken, network } from './axiosConfig';

/*
 * Helpers for welvorra.com's website routes (/owner/*, /buyer/*, /settings/*),
 * used where the mobile API has no equivalent.
 * Reads: GET with accept: application/json -> { component, props }.
 * Writes: POST with `_method` (PATCH/PUT/DELETE) + X-XSRF-TOKEN, same as the
 * website. A successful write may answer with a redirect to plain http, which
 * iOS/Android block ("Network Error" with no status): that counts as success.
 */

type ApiError = { status?: number; errors?: Record<string, string[] | string> };
type Params = Record<string, string | number | undefined>;

/** Any signed-in web page sets the XSRF-TOKEN cookie; this one exists for every role. */
const TOKEN_PAGE = SETTINGS_ROUTES.profile;

export async function getPage<P>(path: string, params?: Params): Promise<P> {
  const res = (await network.get(path, { params })) as unknown;
  if (!res || typeof res !== 'object' || !('props' in res)) {
    throw new Error('Unexpected response from the server.');
  }
  return (res as { props: P }).props;
}

async function ensureXsrf() {
  if (!getXsrfToken()) {
    await network.get(TOKEN_PAGE);
  }
}

/**
 * POST a website form (pass `_method` in the body for PATCH/PUT/DELETE).
 * Retries once on 419 and treats a blocked redirect as success.
 * Resolves to the JSON body when the server sends one.
 */
export async function webWrite<T = unknown>(
  path: string,
  body: object | FormData = {},
): Promise<T | undefined> {
  await ensureXsrf();
  const send = () => network.post(path, body) as Promise<T>;
  try {
    return await send();
  } catch (e) {
    const status = (e as ApiError)?.status;
    if (status == null) {
      return undefined; // blocked http redirect after a successful write
    }
    if (status !== 419) {
      throw e;
    }
    await network.get(TOKEN_PAGE);
    return send();
  }
}

/** GET a JSON route (not a page), e.g. /user/two-factor-qr-code. */
export async function webGet<T>(path: string): Promise<T> {
  return (await network.get(path)) as T;
}

/** Field errors from a 422, keyed by the website's field name. */
export function getFieldErrors(e: unknown): Record<string, string> {
  const errors = (e as ApiError)?.errors;
  if (!errors || typeof errors !== 'object') {
    return {};
  }
  return Object.fromEntries(
    Object.entries(errors).map(([k, v]) => [
      k,
      Array.isArray(v) ? String(v[0]) : String(v),
    ]),
  );
}

/** HTTP status of a rejected request (e.g. 423 = password confirmation needed). */
export function getErrorStatus(e: unknown): number | undefined {
  return (e as ApiError)?.status;
}
