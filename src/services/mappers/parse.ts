import { API_CONSTANTS } from '../../constants/apiConstants';

/**
 * The Welvorra API returns display strings ("AED 2,450,000", "3 Beds",
 * "2,450 sq ft") and site-relative links. These helpers turn them back into
 * values the app can sort, filter and format.
 */

/** "AED 2,450,000" -> 2450000, "AED 240,000 / yr" -> 240000. */
export function parseAmount(text?: string | number | null): number | undefined {
  if (typeof text === 'number') {
    return text;
  }
  const match = text?.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : undefined;
}

const MULTIPLIERS: Record<string, number> = {
  k: 1e3,
  m: 1e6,
  b: 1e9,
};

/** "AED 1M" -> 1000000, "AED 2.9M" -> 2900000, "AED 975K" -> 975000. */
export function parseCompactAmount(text?: string | null): number | undefined {
  const match = text?.replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*([kmb])?\b/i);
  if (!match) {
    return undefined;
  }
  const unit = match[2]?.toLowerCase();
  return Math.round(Number(match[1]) * (unit ? MULTIPLIERS[unit] : 1));
}

/** "3 Beds" -> 3, "1 Bed" -> 1, "Studio" -> 0, null -> undefined. */
export function parseRoomCount(text?: string | null): number | undefined {
  if (!text) {
    return undefined;
  }
  if (/studio/i.test(text)) {
    return 0;
  }
  return parseAmount(text);
}

/** "/property/modern-villa.html" -> "modern-villa". */
export function slugFromHref(href?: string | null): string {
  if (!href) {
    return '';
  }
  const last = href.split('?')[0].split('/').filter(Boolean).pop() ?? '';
  return last.replace(/\.html$/, '');
}

/** "Dubai Hills Estate, Dubai" -> { community: "Dubai Hills Estate", city: "Dubai" }. */
export function splitLocation(text?: string | null): {
  community: string;
  city: string;
} {
  const parts = (text ?? '')
    .split(',')
    .map(p => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    return { community: parts[0] ?? '', city: parts[0] ?? '' };
  }
  return {
    community: parts.slice(0, -1).join(', '),
    city: parts[parts.length - 1],
  };
}

/** Site-relative "/storage/x.jpg" -> absolute URL; absolute URLs pass through. */
export function absoluteUrl(url?: string | null): string | undefined {
  if (!url) {
    return undefined;
  }
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return `${API_CONSTANTS.baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
}

const MONTHS = [
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
  'sep',
  'oct',
  'nov',
  'dec',
];

/** "08 October 2026" / "15 Oct 2026" -> ISO string; '' when unparseable. */
export function parseDisplayDate(text?: string | null): string {
  const match = text?.match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/i);
  if (!match) {
    return '';
  }
  const month = MONTHS.indexOf(match[2].slice(0, 3).toLowerCase());
  if (month < 0) {
    return '';
  }
  return new Date(
    Date.UTC(Number(match[3]), month, Number(match[1])),
  ).toISOString();
}

const ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&nbsp;': ' ',
};

/** HTML body -> plain-text paragraphs (block tags become breaks). */
export function htmlToParagraphs(html?: string | null): string[] {
  if (!html) {
    return [];
  }
  return html
    .replace(/<\s*(br|\/p|\/h[1-6]|\/li|\/div)\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, entity => ENTITIES[entity] ?? ' ')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);
}

export function htmlToText(html?: string | null): string {
  return htmlToParagraphs(html).join('\n\n');
}
