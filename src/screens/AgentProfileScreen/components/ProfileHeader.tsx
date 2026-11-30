import { StyleSheet, View } from 'react-native';
import { AppText, Avatar, Badge } from '../../../components';
import { spacing } from '../../../theme';
import type { Agent } from '../../../types';

/** Centred avatar, name, agency and stat pills above the listings. */
export function ProfileHeader({ agent }: { agent: Agent }) {
  return (
    <View>
      <View style={styles.identity}>
        <Avatar name={agent.name} size={96} />
        <AppText variant="sectionTitle" center style={styles.name}>
          {agent.name}
        </AppText>
        <AppText variant="caption" muted center>
          {agent.agency}
        </AppText>
        <View style={styles.pills}>
          <Badge label={`${agent.forSale} for sale`} tone="sand" size="md" />
          {agent.yearsExperience > 0 ? (
            <Badge
              label={`${agent.yearsExperience} yrs`}
              tone="outline"
              size="md"
            />
          ) : null}
          {agent.languages.length > 0 ? (
            <Badge
              label={agent.languages.join(', ')}
              tone="outline"
              size="md"
            />
          ) : null}
        </View>
      </View>
      <AppText variant="sectionTitle" style={styles.section}>
        Properties For Sale
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  identity: { alignItems: 'center', paddingTop: spacing.xs },
  name: { marginTop: spacing.sm, marginBottom: 4 },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  section: { marginTop: spacing.xl, marginBottom: spacing.sm },
});
