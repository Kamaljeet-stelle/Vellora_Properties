import { getCachedAgent } from '../src/services/agentCache';
import { mapApiBroker } from '../src/services/mappers/agentMapper';
import { mapApiProject } from '../src/services/mappers/catalogMapper';
import {
  mapApiMapPin,
  mapApiPropertyCard,
  mapApiPropertyDetail,
} from '../src/services/mappers/propertyMapper';
import {
  htmlToParagraphs,
  parseCompactAmount,
  parseDisplayDate,
  parseRoomCount,
  slugFromHref,
} from '../src/services/mappers/parse';

// Shapes copied from live Welvorra /api/mobile responses.
const card = {
  id: 1,
  href: '/property/luxury-2br-with-full-marina-view.html',
  image: 'https://www.welvorra.com/backend-api/storage/properties/a.jpg',
  type: 'Apartment',
  isNew: false,
  isFeatured: true,
  isVerified: true,
  price: 'AED 2,850,000',
  title: 'Luxury 2BR with Full Marina View',
  location: 'Dubai Marina, Dubai',
  beds: '2 Beds',
  baths: '3 Baths',
  area: '1,450 sq ft',
  agentName: 'Agent User',
  agentRole: 'Verified Agent',
  tags: ['Ready', 'Resale'],
  email: 'agent@vellora.test',
  phone: null,
};

test('parse helpers', () => {
  expect(parseRoomCount('Studio')).toBe(0);
  expect(parseRoomCount('1 Bed')).toBe(1);
  expect(parseCompactAmount('AED 2.9M')).toBe(2900000);
  expect(parseCompactAmount('AED 257K')).toBe(257000);
  expect(slugFromHref('/brokers/agent-user-3.html')).toBe('agent-user-3');
  expect(parseDisplayDate('08 October 2026')).toBe('2026-10-08T00:00:00.000Z');
  expect(htmlToParagraphs('<h2>A &amp; B</h2>\n<p>Text</p>')).toEqual([
    'A & B',
    'Text',
  ]);
});

test('property card -> Property', () => {
  const property = mapApiPropertyCard(card);
  expect(property).toMatchObject({
    id: 'luxury-2br-with-full-marina-view',
    price: 2850000,
    propertyType: 'apartment',
    category: 'residential',
    bedrooms: 2,
    bathrooms: 3,
    areaSqft: 1450,
    community: 'Dubai Marina',
    city: 'Dubai',
    completion: 'ready',
    purpose: 'sale',
  });
  expect(getCachedAgent(property.agentId)?.email).toBe('agent@vellora.test');
});

test('rental and commercial cards', () => {
  const rent = mapApiPropertyCard({
    ...card,
    type: 'Office',
    price: 'AED 240,000 / yr',
    beds: 'Studio',
  });
  expect(rent).toMatchObject({
    price: 240000,
    purpose: 'rent',
    propertyType: 'office',
    category: 'commercial',
    bedrooms: 0,
  });
});

test('property detail uses gallery, map, details and broker slug', () => {
  const property = mapApiPropertyDetail({
    ...card,
    slug: 'luxury-2br-with-full-marina-view',
    price_aed: 2850000,
    purpose: 'sale',
    gallery: ['/storage/properties/b.jpg'],
    map: { lat: 25.0805, lng: 55.1403 },
    details: [
      { label: 'Furnishing', value: 'Furnished' },
      { label: 'Added on', value: '08 October 2026' },
      { label: 'Completion', value: 'Off-Plan' },
    ],
    amenities: ['Concierge'],
    agent: {
      name: 'Agent User',
      email: 'agent@vellora.test',
      href: '/api/mobile/brokers/agent-user-3',
    },
  });
  expect(property.images).toEqual([
    'https://www.welvorra.com/backend-api/storage/properties/b.jpg',
  ]);
  expect(property).toMatchObject({
    latitude: 25.0805,
    furnishing: 'furnished',
    completion: 'off-plan',
    agentId: 'agent-user-3',
    addedAt: '2026-10-08T00:00:00.000Z',
  });
});

test('map pin, project and broker', () => {
  expect(
    mapApiMapPin({
      id: 1,
      lat: 25.08,
      lng: 55.14,
      price: 'AED 2.9M',
      title: 'Luxury 2BR',
      href: '/property/luxury-2br.html',
      meta: 'Apartment · 2 Beds',
    }),
  ).toMatchObject({ id: 'luxury-2br', price: 2900000, bedrooms: 2 });
  expect(
    mapApiProject({
      id: 5,
      slug: 'arabian-hills',
      href: '/for-sale/property/al-ain/arabian-hills',
      title: 'Arabian Hills Estate',
      price: 'AED 1M',
      handover: 'Handover Q4 2027',
      location: 'Al Foah, Al Ain',
      developer: null,
    }),
  ).toMatchObject({
    id: 'arabian-hills',
    startingPrice: 1000000,
    handover: 'Q4 2027',
    paymentPlan: '—',
  });
  expect(
    mapApiBroker({
      id: 3,
      name: 'Agent User',
      slug: 'agent-user-3',
      sales: 8,
      languages: 'English, Arabic',
    }),
  ).toMatchObject({ id: 'agent-user-3', forSale: 8, languages: ['English', 'Arabic'] });
});
