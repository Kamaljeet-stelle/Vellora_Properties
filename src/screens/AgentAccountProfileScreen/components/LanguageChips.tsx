import { View } from 'react-native';
import { AppText, Chip } from '../../../components';
import { useAppTheme } from '../../../theme';
import { AGENT_LANGUAGES } from '../../../types';
import { styles } from './LanguageChips.styles';

type LanguageChipsProps = {
  selected: string[];
  onToggle: (language: string) => void;
  errorText?: string;
};

/** Website "Languages" multi-select. */
export function LanguageChips({ selected, onToggle, errorText }: LanguageChipsProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.wrap}>
      <AppText variant="label">Languages</AppText>
      <View style={styles.chips}>
        {AGENT_LANGUAGES.map(language => (
          <Chip
            key={language}
            label={language}
            selected={selected.includes(language)}
            onPress={() => onToggle(language)}
          />
        ))}
      </View>
      {errorText ? (
        <AppText variant="caption" color={colors.danger}>
          {errorText}
        </AppText>
      ) : null}
    </View>
  );
}
