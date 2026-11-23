import { remoteImages } from '../../theme';

export type SlideTitlePart = { text: string; highlight?: boolean };

export type OnboardingSlideData = {
  key: string;
  image: string;
  title: SlideTitlePart[];
  subtitle: string;
};

export const ONBOARDING_SLIDES: OnboardingSlideData[] = [
  {
    key: 'home',
    image: remoteImages.onboarding[0],
    title: [
      { text: 'Find a place\nthat feels ' },
      { text: 'like home', highlight: true },
    ],
    subtitle: 'Browse apartments, villas and plots for sale across the UAE.',
  },
  {
    key: 'search',
    image: remoteImages.onboarding[1],
    title: [
      { text: 'Search exactly ' },
      { text: 'how you want', highlight: true },
    ],
    subtitle:
      'Filter by type, price, bedrooms and amenities to find exactly what fits.',
  },
  {
    key: 'agents',
    image: remoteImages.onboarding[2],
    title: [
      { text: 'Talk to agents\n' },
      { text: 'directly', highlight: true },
    ],
    subtitle:
      'Call, email or WhatsApp agents and track every property you contact.',
  },
];

/** Space reserved at the bottom of each slide for the fixed dots + buttons. */
export const FOOTER_HEIGHT = 190;
