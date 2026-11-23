import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '../../../components';
import { spacing } from '../../../theme';

type DetailsSectionProps = {
  title: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/** Titled block used for every section of the details body. */
export function DetailsSection({
  title,
  children,
  style,
}: DetailsSectionProps) {
  return (
    <View style={[styles.section, style]}>
      <AppText variant="sectionTitle" style={styles.title}>
        {title}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xl },
  title: { marginBottom: spacing.sm },
});
