import { List } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PropertyCard } from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchMapPropertiesService } from '../../services/property.services';
import type { PropertyFilters } from '../../types';
import { useAppTheme } from '../../theme';
import { ListingsHeader } from '../ListingsScreen/components/ListingsHeader';
import { getSearchLabel } from '../ListingsScreen/data';
import { PriceMarker } from './components';
import { DUBAI_REGION, hasCoordinates } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'MapView'>;

const NO_FILTERS: PropertyFilters = {};

export function MapViewScreen({ navigation, route }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const filters = route.params?.filters ?? NO_FILTERS;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data, loading } = useAsyncData(
    () => fetchMapPropertiesService(filters),
    JSON.stringify(filters),
  );

  const mapped = useMemo(() => (data ?? []).filter(hasCoordinates), [data]);
  const selected = mapped.find(p => p.id === selectedId) ?? mapped[0];

  const backToList = () =>
    navigation.popTo('Listings', { filters }, { merge: true });

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      <ListingsHeader
        filters={filters}
        searchLabel={getSearchLabel(filters)}
        onBack={navigation.goBack}
        onSearchPress={() =>
          navigation.navigate('MainTabs', { screen: 'Search' })
        }
        onOpenFilters={() => navigation.navigate('Filters', { filters })}
        onRightPress={backToList}
        rightIcon={List}
        rightLabel="List view"
      />
      <View style={styles.mapWrap}>
        <MapView
          style={styles.map}
          initialRegion={
            filters.near ? { ...DUBAI_REGION, ...filters.near } : DUBAI_REGION
          }
          showsUserLocation={!!filters.near}
        >
          {mapped.map(property => {
            const isSelected = property.id === selected?.id;
            return (
              // The API returns every matching pin (hundreds): markers are
              // snapshotted once, and re-keyed so selection redraws them.
              <Marker
                key={`${property.id}-${isSelected}`}
                tracksViewChanges={false}
                coordinate={{
                  latitude: property.latitude,
                  longitude: property.longitude,
                }}
                onPress={() => setSelectedId(property.id)}
                zIndex={isSelected ? 2 : 1}
                accessibilityLabel={property.title}
              >
                <PriceMarker price={property.price} selected={isSelected} />
              </Marker>
            );
          })}
        </MapView>
        {loading ? (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        ) : null}
        {selected ? (
          <View style={[styles.card, { bottom: insets.bottom + 16 }]}>
            <PropertyCard
              property={selected}
              variant="compact"
              onPress={propertyId =>
                navigation.navigate('PropertyDetails', { propertyId })
              }
            />
          </View>
        ) : null}
      </View>
    </View>
  );
}
