import { MessageSquare } from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItem,
} from 'react-native';
import { AppText, EmptyState, ScreenLayout } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { AccountEnquiry } from '../../types';
import { EnquiryCard } from './components';
import { useBuyerEnquiries } from './hooks/useBuyerEnquiries';
import { styles } from './styles';

type Props = RootStackScreenProps<'BuyerEnquiries'>;

function Separator() {
  return <View style={styles.separator} />;
}

export function BuyerEnquiriesScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const enquiries = useBuyerEnquiries();

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<AccountEnquiry>>(
    ({ item }) => <EnquiryCard enquiry={item} onOpenProperty={openProperty} />,
    [openProperty],
  );

  return (
    <ScreenLayout title="My Enquiries">
      <FlatList
        data={enquiries.items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        onEndReached={enquiries.loadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={enquiries.refreshing}
            onRefresh={enquiries.refresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <AppText variant="caption" muted style={styles.intro}>
            Messages you sent to agents while signed in.
          </AppText>
        }
        ListFooterComponent={
          enquiries.loadingMore ? (
            <ActivityIndicator
              color={colors.primary}
              style={styles.footerLoader}
            />
          ) : null
        }
        ListEmptyComponent={
          enquiries.loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : enquiries.error ? (
            <EmptyState
              title="Unable to load enquiries"
              message={enquiries.error}
              actionLabel="Try again"
              onAction={enquiries.refresh}
            />
          ) : (
            <EmptyState
              icon={MessageSquare}
              title="No enquiries yet"
              message="Enquiries you send to agents while signed in are tracked here."
            />
          )
        }
      />
    </ScreenLayout>
  );
}
