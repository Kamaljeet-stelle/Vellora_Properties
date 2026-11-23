import { View } from 'react-native';
import { AppText } from '../../../components';
import { useAppTheme } from '../../../theme';
import { styles } from './PasswordRules.styles';

type PasswordRulesProps = { rules: { label: string; passed: boolean }[] };

/** Grey box listing password rules; bullet turns green once satisfied. */
export function PasswordRules({ rules }: PasswordRulesProps) {
  const { colors } = useAppTheme();
  return (
    <View
      style={[
        styles.box,
        { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
      ]}
    >
      {rules.map(rule => (
        <View
          key={rule.label}
          style={styles.row}
          accessibilityState={{ checked: rule.passed }}
        >
          <View
            style={[
              styles.bullet,
              {
                backgroundColor: rule.passed
                  ? colors.success
                  : colors.textMuted,
              },
            ]}
          />
          <AppText
            variant="caption"
            color={rule.passed ? colors.success : colors.textSecondary}
          >
            {rule.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
