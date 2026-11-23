import { API_ENDPOINTS, USE_MOCK_API } from '../constants/apiConstants';
import type { AppNotification, MyListing, SellDraft } from '../types';
import { network } from './axiosConfig';
import { mockDelay, mockMyListings, mockNotifications } from './mock';

export async function submitListingService(
  draft: SellDraft,
): Promise<MyListing> {
  if (USE_MOCK_API) {
    const reference = `DRV-U${Math.floor(10000 + Math.random() * 89999)}`;
    return mockDelay(
      {
        id: reference,
        reference,
        title: draft.title || 'New listing',
        price: Number(draft.price?.replace(/\D/g, '')) || 0,
        image: draft.photos[0] ?? '',
        status: 'under-review',
        createdAt: new Date().toISOString(),
      },
      800,
    );
  }
  return (await network.post(API_ENDPOINTS.listings, draft)) as MyListing;
}

export async function fetchMyListingsService(): Promise<MyListing[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockMyListings);
  }
  const data = (await network.get(API_ENDPOINTS.myListings)) as {
    items?: MyListing[];
  };
  return data?.items ?? [];
}

export async function fetchNotificationsService(): Promise<AppNotification[]> {
  if (USE_MOCK_API) {
    return mockDelay(mockNotifications);
  }
  const data = (await network.get(API_ENDPOINTS.notifications)) as {
    items?: AppNotification[];
  };
  return data?.items ?? [];
}
