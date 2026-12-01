import { House } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageProps,
  type ImageStyle,
  type StyleProp,
} from 'react-native';
import { useAppTheme } from '../../theme';

type PropertyImageProps = Omit<ImageProps, 'source' | 'style' | 'onError'> & {
  uri?: string;
  style?: StyleProp<ImageStyle>;
  /** Placeholder icon size; defaults to a size that suits cards. */
  iconSize?: number;
};

/**
 * Property photo with a branded placeholder when the URL is missing or fails
 * to load (e.g. the server returns 404 for /storage/... files), instead of an
 * empty white box.
 */
export function PropertyImage({
  uri,
  style,
  iconSize = 32,
  ...imageProps
}: PropertyImageProps) {
  const { colors } = useAppTheme();
  const [failed, setFailed] = useState(false);

  // A recycled list row can get a new photo: give it a fresh try.
  useEffect(() => setFailed(false), [uri]);

  if (!uri || failed) {
    return (
      <View
        style={[style, styles.placeholder, { backgroundColor: colors.primarySoft }]}
        accessibilityLabel="Photo not available"
      >
        <House size={iconSize} color={colors.primary} strokeWidth={1.3} />
      </View>
    );
  }
  return (
    <Image
      {...imageProps}
      source={{ uri }}
      style={[style, { backgroundColor: colors.surfaceMuted }]}
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: 'center', justifyContent: 'center' },
});
