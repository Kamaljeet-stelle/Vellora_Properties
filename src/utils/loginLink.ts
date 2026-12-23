/** Token from welvorra://login-link?token=…, or null for any other URL. */
export function getLoginLinkToken(url: string | null): string | null {
  const match = url?.match(
    /^welvorra:\/\/login-link\/?\?(?:[^#]*&)?token=([A-Za-z0-9_-]+)/,
  );
  return match ? match[1] : null;
}
