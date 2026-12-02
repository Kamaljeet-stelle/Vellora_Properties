import { PROPERTY_TYPE_LABELS } from '../constants/appConstants';
import { joinPhone } from '../utils/phone';
import { USE_MOCK_API } from '../constants/apiConstants';
import type { Location, MyListing, SellDraft } from '../types';
import {
  fetchSellOptionsService,
  requestValuationService,
} from './content.services';
import { mapOptionLocation } from './mappers/catalogMapper';
import { mockDelay, mockMyListings } from './mock';

/** Locations the Sell form accepts (ids are the API's numeric location ids). */
export async function fetchSellLocationsService(): Promise<Location[]> {
  const options = await fetchSellOptionsService();
  return options.locations.map(mapOptionLocation);
}

function newReference(): string {
  return `DRV-U${Math.floor(10000 + Math.random() * 89999)}`;
}

function toNumber(text?: string): number | undefined {
  const value = Number(text?.replace(/[^\d.]/g, ''));
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

/** Everything the valuation endpoint has no field for goes in the message. */
function buildMessage(draft: SellDraft): string {
  return [
    draft.title,
    draft.building ? `Building/project: ${draft.building}` : '',
    draft.bathrooms != null ? `Bathrooms: ${draft.bathrooms}` : '',
    `Completion: ${draft.completion === 'ready' ? 'Ready' : 'Off-plan'}`,
    draft.amenities.length ? `Amenities: ${draft.amenities.join(', ')}` : '',
    `Listed by: ${draft.role}`,
    draft.description ?? '',
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * The mobile API has no listing-submission endpoint; the Sell flow sends a
 * valuation request (POST /sell), which the Welvorra team follows up on.
 * Photos are not uploaded: the endpoint has no field for them.
 */
export async function submitListingService(
  draft: SellDraft,
): Promise<MyListing> {
  const listing: MyListing = {
    id: newReference(),
    reference: '',
    title: draft.title || 'New listing',
    price: toNumber(draft.price) ?? 0,
    image: draft.photos[0] ?? '',
    status: 'under-review',
    createdAt: new Date().toISOString(),
  };
  listing.reference = listing.id;
  if (USE_MOCK_API) {
    return mockDelay(listing, 800);
  }

  const options = await fetchSellOptionsService();
  const location = options.locations.find(l => l.label === draft.community);
  if (!location) {
    throw new Error('Choose a community from the list.');
  }
  const typeLabel = draft.propertyType
    ? PROPERTY_TYPE_LABELS[draft.propertyType].toLowerCase()
    : '';
  const type = options.types.find(t => t.label.toLowerCase() === typeLabel);
  if (!type) {
    throw new Error('Choose a property type.');
  }

  await requestValuationService({
    name: draft.contactName ?? '',
    email: draft.email ?? '',
    phone: joinPhone(draft.mobileCountry, draft.mobile ?? '') ?? '',
    goal: 'sell',
    locationId: location.value,
    propertyTypeId: type.value,
    bedrooms: draft.bedrooms,
    areaSqft: toNumber(draft.area),
    expectedPrice: toNumber(draft.price),
    furnishing: draft.furnishing,
    message: buildMessage(draft),
  });
  return listing;
}

/** Not in the mobile API yet: "My listings" stays on local data. */
export async function fetchMyListingsService(): Promise<MyListing[]> {
  return mockDelay(USE_MOCK_API ? mockMyListings : []);
}
