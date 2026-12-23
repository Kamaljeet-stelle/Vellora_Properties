import { useCallback, useEffect } from 'react';
import {
  ActivityIndicator,
  Linking,
  Platform,
  ScrollView,
  Share,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  appAlert,
  ContactButtons,
  EmptyState,
  ScreenLayout,
} from '../../components';
import {
  useContactAgent,
  useSavedProperties,
  type ContactChannel,
} from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import {
  AboutSection,
  AmenitiesGrid,
  InfoTable,
  ListedByCard,
  LocationMap,
  MortgageCalculator,
  PropertyHero,
  PropertySummary,
  SimilarProperties,
} from './components';
import { buildInfoRows, descriptionText, mapsUrl, shareMessage } from './data';
import { usePropertyDetails } from './hooks/usePropertyDetails';
import { styles } from './styles';

type Props = RootStackScreenProps<'PropertyDetails'>;

export function PropertyDetailsScreen({ navigation, route }: Props) {
  const { propertyId } = route.params;
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { property, agent, similar, loading, error, refresh } =
    usePropertyDetails(propertyId);
  const { savedIds, toggle } = useSavedProperties();
  const contact = useContactAgent();

  useEffect(() => {
    if (!loading && !error && property === null) {
      navigation.replace('PropertyUnavailable');
    }
  }, [loading, error, property, navigation]);

  const openImage = useCallback(
    (index: number) => navigation.navigate('Gallery', { propertyId, index }),
    [navigation, propertyId],
  );

  const openProperty = useCallback(
    (id: string) => navigation.push('PropertyDetails', { propertyId: id }),
    [navigation],
  );

  if (!property) {
    return (
      <ScreenLayout title="Property">
        {error ? (
          <EmptyState
            title="Couldn't load this property"
            message={error}
            actionLabel="Try again"
            onAction={refresh}
          />
        ) : (
          <ActivityIndicator color={colors.primary} style={styles.loader} />
        )}
      </ScreenLayout>
    );
  }

  const onShare = async () => {
    try {
      await Share.share({ message: shareMessage(property) });
    } catch {
      appAlert('Unable to share', 'Please try again.');
    }
  };

  const onOpenMap = async () => {
    if (property.latitude == null || property.longitude == null) {
      return;
    }
    try {
      await Linking.openURL(
        mapsUrl(property.latitude, property.longitude, Platform.OS),
      );
    } catch {
      appAlert('Unable to open maps', 'No maps app is available.');
    }
  };

  const onContact = (channel: ContactChannel) => {
    if (agent) {
      contact(channel, agent, property);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <PropertyHero
          images={property.images}
          featured={property.featured}
          verified={property.verified}
          saved={savedIds.includes(property.id)}
          onBack={navigation.goBack}
          onShare={onShare}
          onToggleSave={() => toggle(property.id)}
          onOpenImage={openImage}
        />
        <View style={styles.body}>
          <PropertySummary property={property} />
          <AboutSection text={descriptionText(property)} />
          <InfoTable rows={buildInfoRows(property)} />
          <AmenitiesGrid amenities={property.amenities} />
          {property.latitude != null && property.longitude != null ? (
            <LocationMap
              latitude={property.latitude}
              longitude={property.longitude}
              price={property.price}
              onPress={onOpenMap}
            />
          ) : null}
          {agent ? (
            <ListedByCard
              agent={agent}
              onPress={() =>
                navigation.navigate('AgentProfile', { agentId: agent.id })
              }
            />
          ) : null}
          <MortgageCalculator
            price={property.price}
            currency={property.currency}
          />
          <SimilarProperties
            properties={similar}
            savedIds={savedIds}
            onPress={openProperty}
            onToggleSave={toggle}
          />
        </View>
      </ScrollView>
      {agent ? (
        <View
          style={[
            styles.footer,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: Math.max(insets.bottom, 16),
            },
          ]}
        >
          <ContactButtons agent={agent} variant="full" onPress={onContact} />
        </View>
      ) : null}
    </View>
  );
}
