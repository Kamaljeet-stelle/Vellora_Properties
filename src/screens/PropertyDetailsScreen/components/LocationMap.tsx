import { Pressable, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { AppText } from '../../../components';
import { colors as brand, useAppTheme } from '../../../theme';
import { formatCompactPrice } from '../../../utils';
import { DetailsSection } from './DetailsSection';
import { styles } from './LocationMap.styles';

type LocationMapProps = {
  latitude: number;
  longitude: number;
  price: number;
  onPress: () => void;
};

const DELTA = 0.012;

/** Static map preview with a maroon price bubble; tap opens the maps app. */
export function LocationMap({
  latitude,
  longitude,
  price,
  onPress,
}: LocationMapProps) {
  const { colors } = useAppTheme();
  return (
    <DetailsSection title="Location">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open location in maps"
        onPress={onPress}
        style={[styles.frame, { borderColor: colors.border }]}
      >
        <View pointerEvents="none" style={styles.fill}>
          <MapView
            style={styles.fill}
            initialRegion={{
              latitude,
              longitude,
              latitudeDelta: DELTA,
              longitudeDelta: DELTA,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
            toolbarEnabled={false}
            showsPointsOfInterests={false}
          >
            <Marker
              coordinate={{ latitude, longitude }}
              tracksViewChanges={false}
            >
              <View style={styles.marker}>
                <View
                  style={[styles.bubble, { backgroundColor: colors.primary }]}
                >
                  <AppText variant="label" color={brand.white}>
                    {formatCompactPrice(price)}
                  </AppText>
                </View>
                <View
                  style={[styles.tail, { borderTopColor: colors.primary }]}
                />
              </View>
            </Marker>
          </MapView>
        </View>
      </Pressable>
    </DetailsSection>
  );
}
