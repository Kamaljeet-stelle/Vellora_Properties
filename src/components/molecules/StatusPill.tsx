import { StyleSheet, View } from 'react-native';
import { colors as brand, radius } from '../../theme';
import type { StatusTag } from '../../types';
import { AppText } from '../atoms';

type Tone = { bg: string; fg: string };

const GREEN: Tone = { bg: brand.successSoft, fg: brand.success };
const AMBER: Tone = { bg: '#FFF4E0', fg: '#A65F00' };
const RED: Tone = { bg: brand.dangerSoft, fg: brand.danger };
const BRAND: Tone = { bg: brand.sand, fg: brand.primary };
const GREY: Tone = { bg: '#F0ECE9', fg: brand.gray };

/** Status values used by welvorra.com listings, enquiries and requests. */
const TONES: Record<string, Tone> = {
  published: GREEN,
  active: GREEN,
  won: GREEN,
  closed: GREY,
  sold: GREY,
  rented: GREY,
  draft: GREY,
  withdrawn: GREY,
  lost: GREY,
  pending: AMBER,
  in_review: AMBER,
  contacted: AMBER,
  viewing: AMBER,
  matched: AMBER,
  rejected: RED,
  expired: RED,
  new: BRAND,
};

/** Small rounded status label, e.g. "Pending Approval", "New". */
export function StatusPill({ status }: { status: StatusTag }) {
  const tone = TONES[status.value] ?? BRAND;
  return (
    <View style={[styles.pill, { backgroundColor: tone.bg }]}>
      <AppText variant="tiny" color={tone.fg} numberOfLines={1}>
        {status.label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
