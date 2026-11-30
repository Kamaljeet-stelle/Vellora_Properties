import { ClipboardList, Plus } from 'lucide-react-native';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  View,
  type ListRenderItem,
} from 'react-native';
import { EmptyState, ScreenLayout, appAlert } from '../../components';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import type { MyListing } from '../../types';
import { ListingRow } from './components';
import { useMyListings } from './hooks/useMyListings';
import { styles } from './styles';

type Props = RootStackScreenProps<'MyListings'>;

function Separator() {
  return <View style={styles.separator} />;
}

export function MyListingsScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const { items, loading, remove } = useMyListings();

  const openMenu = useCallback(
    (listing: MyListing) => {
      appAlert(listing.title, listing.reference, [
        {
          text: 'Edit price',
          onPress: () =>
            appAlert(
              'Coming soon',
              'Editing the price will be available soon.',
            ),
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            appAlert(
              'Delete listing?',
              'This listing will be removed from Welvorra.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => remove(listing.id),
                },
              ],
            ),
        },
        { text: 'Cancel', style: 'cancel' },
      ]);
    },
    [remove],
  );

  const renderItem = useCallback<ListRenderItem<MyListing>>(
    ({ item }) => <ListingRow listing={item} onMore={openMenu} />,
    [openMenu],
  );

  return (
    <ScreenLayout
      title="My Listings"
      headerRight={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Post a property"
          hitSlop={12}
          onPress={() => navigation.navigate('SellFlow')}
        >
          <Plus size={26} color={colors.textPrimary} strokeWidth={2} />
        </Pressable>
      }
    >
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : (
            <EmptyState
              icon={ClipboardList}
              title="No listings yet"
              message="Properties you list for sale will appear here."
              actionLabel="Post a property"
              onAction={() => navigation.navigate('SellFlow')}
            />
          )
        }
      />
    </ScreenLayout>
  );
}
