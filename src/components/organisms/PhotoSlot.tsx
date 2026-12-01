import { ImagePlus, X } from 'lucide-react-native';
import { Image, Pressable, View } from 'react-native';
import { AppButton, AppText } from '../atoms';
import { useAppTheme } from '../../theme';
import { styles } from './PhotoSlot.styles';

type PhotoSlotProps = {
  label: string;
  hint?: string;
  errorText?: string;
  /** Newly picked local photo. */
  pickedUri?: string;
  /** Photo already saved on the record. */
  currentUri?: string;
  currentLabel?: string;
  onPick: () => void;
  onClear: () => void;
};

/** Single image field: preview + choose/change, like a file input. */
export function PhotoSlot({
  label,
  hint,
  errorText,
  pickedUri,
  currentUri,
  currentLabel,
  onPick,
  onClear,
}: PhotoSlotProps) {
  const { colors } = useAppTheme();
  const preview = pickedUri ?? currentUri;
  return (
    <View>
      <AppText variant="label" style={styles.label}>
        {label}
      </AppText>
      <View style={styles.slotRow}>
        {preview ? (
          <View>
            <Image
              source={{ uri: preview }}
              style={[styles.slotImage, { borderColor: colors.border }]}
            />
            {pickedUri ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remove new ${label.toLowerCase()}`}
                hitSlop={8}
                onPress={onClear}
                style={[styles.clear, { backgroundColor: colors.primary }]}
              >
                <X size={14} color={colors.onPrimary} />
              </Pressable>
            ) : null}
          </View>
        ) : null}
        <View style={styles.slotBody}>
          {!pickedUri && currentUri && currentLabel ? (
            <AppText variant="caption" muted>
              {currentLabel}
            </AppText>
          ) : null}
          <AppButton
            title={preview ? 'Change' : 'Choose photo'}
            icon={ImagePlus}
            variant="light"
            size="sm"
            fullWidth={false}
            onPress={onPick}
          />
        </View>
      </View>
      {errorText ? (
        <AppText variant="caption" color={colors.danger} style={styles.below}>
          {errorText}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" muted style={styles.below}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}
