import { Mail, Phone } from 'lucide-react-native';
import { memo } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { AppText, StatusPill, showToast, PropertyImage } from '../../../components';
import { useAppTheme } from '../../../theme';
import type { AccountEnquiry } from '../../../types';
import { styles } from './EnquiryCard.styles';

type EnquiryCardProps = {
  enquiry: AccountEnquiry;
  onOpenProperty: (slug: string) => void;
};

function openUrl(url: string) {
  Linking.openURL(url).catch(() =>
    showToast('No app available to open this link.', { type: 'error' }),
  );
}

export function enquiryMeta(enquiry: AccountEnquiry) {
  return [enquiry.subject?.meta, enquiry.source, enquiry.sentAgo]
    .filter(Boolean)
    .join(' · ');
}

export const EnquiryCard = memo(function EnquiryCardBase({
  enquiry,
  onOpenProperty,
}: EnquiryCardProps) {
  const { colors } = useAppTheme();
  const { subject, agent } = enquiry;
  const slug = subject?.slug;
  const open = slug ? () => onOpenProperty(slug) : undefined;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.top}>
        {subject?.image ? (
          <Pressable onPress={open} disabled={!open}>
            <PropertyImage
              uri={subject.image}
              style={[styles.image, { backgroundColor: colors.surfaceMuted }]}
              accessibilityLabel={subject.title}
            />
          </Pressable>
        ) : null}
        <View style={styles.text}>
          <Pressable onPress={open} disabled={!open}>
            <AppText
              variant="cardTitle"
              numberOfLines={2}
              color={open ? colors.primary : undefined}
            >
              {subject?.title ?? 'General enquiry'}
            </AppText>
          </Pressable>
          <AppText variant="caption" muted numberOfLines={2}>
            {enquiryMeta(enquiry)}
          </AppText>
          <StatusPill status={enquiry.status} />
        </View>
      </View>

      {enquiry.message ? (
        <AppText variant="body" numberOfLines={4}>
          {enquiry.message}
        </AppText>
      ) : null}

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        {agent ? <AppText variant="label">{agent.name}</AppText> : null}
        {agent?.phone ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => openUrl(`tel:${agent.phone}`)}
            style={styles.link}
          >
            <Phone size={14} color={colors.primary} />
            <AppText variant="label" color={colors.primary}>
              {agent.phone}
            </AppText>
          </Pressable>
        ) : null}
        {agent?.email ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => openUrl(`mailto:${agent.email}`)}
            style={styles.link}
          >
            <Mail size={14} color={colors.primary} />
            <AppText variant="label" color={colors.primary}>
              Email
            </AppText>
          </Pressable>
        ) : null}
        {enquiry.sent ? (
          <AppText variant="caption" muted style={styles.sent}>
            {enquiry.sent}
          </AppText>
        ) : null}
      </View>
    </View>
  );
});
