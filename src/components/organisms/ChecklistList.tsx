import { Check } from 'lucide-react-native';
import { View } from 'react-native';
import { AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import type { ChecklistItem } from '../../types';
import { styles } from './ChecklistList.styles';

/** Agent "Profile checklist": ✓ when done, empty circle otherwise. */
export function ChecklistList({ items }: { items: ChecklistItem[] }) {
  const { colors } = useAppTheme();
  return (
    <View>
      {items.map(item => (
        <View
          key={item.label}
          style={[styles.row, { borderBottomColor: colors.border }]}
        >
          {item.done ? (
            <View style={[styles.mark, { backgroundColor: colors.success }]}>
              <Check size={13} color={colors.onPrimary} strokeWidth={3} />
            </View>
          ) : (
            <View
              style={[styles.mark, styles.open, { borderColor: colors.border }]}
            />
          )}
          <View style={styles.body}>
            <AppText variant="label">{item.label}</AppText>
            {item.hint ? (
              <AppText variant="caption" muted>
                {item.hint}
              </AppText>
            ) : null}
          </View>
        </View>
      ))}
    </View>
  );
}
