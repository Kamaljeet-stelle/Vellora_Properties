import type { AgentDashboard } from '../../types';

type Verification = AgentDashboard['verification'];

/** Copy for the dashboard verification card (website wording). */
export function verificationCopy(v: Verification): {
  title: string;
  text: string;
  cta?: string;
} {
  if (v.status === 'verified') {
    return {
      title: 'Verified agent',
      text: `Broker registration ${v.brn ?? ''} is confirmed. Your listings show the verified badge.`,
    };
  }
  if (v.status === 'pending') {
    return {
      title: 'Verification in review',
      text: `We're checking registration ${v.brn ?? ''} with RERA. This usually takes up to 2 business days.`,
      cta: 'View profile',
    };
  }
  return {
    title: 'Get verified',
    text: 'Add your RERA BRN to earn the verified badge and build trust with buyers.',
    cta: 'Add BRN & request verification',
  };
}

export const dashboardIntro = (agency?: string) =>
  `Your listings, leads and performance at a glance${agency ? ` · ${agency}` : ''}.`;
