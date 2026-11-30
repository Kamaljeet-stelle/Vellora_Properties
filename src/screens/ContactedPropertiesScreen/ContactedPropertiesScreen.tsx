import { PhoneCall } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  View,
  type ListRenderItem,
} from 'react-native';
import { EmptyState, PropertyCard, ScreenLayout } from '../../components';
import { useAsyncData } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { fetchPropertiesByIdsService } from '../../services/property.services';
import { useAppSelector } from '../../store/hooks';
import { useAppTheme } from '../../theme';
import type { Property } from '../../types';
import { pickByIds } from './data';
import { styles } from './styles';

type Props = RootStackScreenProps<'ContactedProperties'>;

function Separator() {
  return <View style={styles.separator} />;
}

export function ContactedPropertiesScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const contactedIds = useAppSelector(state => state.saved.contactedIds);
  const { data, loading } = useAsyncData(
    () => fetchPropertiesByIdsService(contactedIds),
    contactedIds.join(','),
  );
  const properties = useMemo(
    () => pickByIds(data ?? [], contactedIds),
    [data, contactedIds],
  );

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<Property>>(
    ({ item }) => (
      <PropertyCard property={item} variant="compact" onPress={openProperty} />
    ),
    [openProperty],
  );

  const showLoader = loading && contactedIds.length > 0;

  return (
    <ScreenLayout title="Contacted Properties">
      <FlatList
        data={properties}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={
          properties.length ? styles.list : [styles.list, styles.empty]
        }
        ListEmptyComponent={
          showLoader ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : (
            <EmptyState
              icon={PhoneCall}
              title="No contacted properties"
              message="Properties you call, email or WhatsApp about will appear here."
              actionLabel="Find properties"
              onAction={() =>
                navigation.navigate('MainTabs', { screen: 'Search' })
              }
            />
          )
        }
      />
    </ScreenLayout>
  );
}
