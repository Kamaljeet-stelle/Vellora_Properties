import type { AccountEnquiry, PropertyFilters } from '../../types';

/** Same mapping as the Saved Searches screen: only the purpose is shared. */
export function filtersFromSearchUrl(url: string): PropertyFilters {
  if (/\/for-rent\b/.test(url)) {
    return { purpose: 'rent' };
  }
  if (/\/for-sale\b/.test(url)) {
    return { purpose: 'sale' };
  }
  return {};
}

/** "Website · Sara Khan · 2 days ago" */
export function enquiryLine(enquiry: AccountEnquiry) {
  return [enquiry.source, enquiry.agent?.name, enquiry.sentAgo]
    .filter(Boolean)
    .join(' · ');
}
