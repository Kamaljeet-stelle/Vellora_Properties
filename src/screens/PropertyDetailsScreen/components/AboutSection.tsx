import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../../../components';
import { spacing } from '../../../theme';
import { DESCRIPTION_CLAMP_CHARS, DESCRIPTION_CLAMP_LINES } from '../data';
import { DetailsSection } from './DetailsSection';

/** "About this property" with a 3-line clamp and Read more / Show less. */
export function AboutSection({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = text.length > DESCRIPTION_CLAMP_CHARS;
  return (
    <DetailsSection title="About this property" style={styles.section}>
      <AppText
        muted
        numberOfLines={expanded ? undefined : DESCRIPTION_CLAMP_LINES}
      >
        {text}
      </AppText>
      {canExpand ? (
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={() => setExpanded(value => !value)}
          style={styles.toggle}
        >
          <AppText variant="label" style={styles.underline}>
            {expanded ? 'Show less' : 'Read more'}
          </AppText>
        </Pressable>
      ) : null}
    </DetailsSection>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.lg },
  toggle: { alignSelf: 'flex-start', marginTop: spacing.sm },
  underline: { textDecorationLine: 'underline' },
});
