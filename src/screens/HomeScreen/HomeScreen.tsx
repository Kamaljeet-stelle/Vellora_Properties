import { useIsFocused } from '@react-navigation/native';
import { Building2, UserSearch } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppButton,
  AppText,
  EmptyState,
  ProjectCard,
  PropertyCard,
  SectionHeader,
} from '../../components';
import { useSavedProperties } from '../../hooks';
import type { TabScreenProps } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setLocationPermission } from '../../store/slices/appSlice';
import type { Location, Project, Property, PropertyFilters } from '../../types';
import { useAppTheme } from '../../theme';
import {
  CategoryTiles,
  FeaturedCarousel,
  HomeHero,
  LocationPermissionSheet,
  PopularLocations,
  ProjectsCarousel,
  PromoBanner,
  QuickLinks,
  type QuickLink,
} from './components';
import {
  SEGMENT_TITLES,
  categoriesFor,
  segmentFilters,
  type MarketSegment,
} from './data';
import { useHomeData } from './hooks/useHomeData';
import { styles } from './styles';

type Props = TabScreenProps<'Home'>;

/** Bottom list rows: newest properties (Buy / Commercial) or projects (New Projects). */
type HomeRow =
  | { kind: 'property'; id: string; property: Property }
  | { kind: 'project'; id: string; project: Project };

export function HomeScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();
  const locationPermission = useAppSelector(
    state => state.app.locationPermission,
  );
  const [segment, setSegment] = useState<MarketSegment>('buy');
  const { savedIds, toggle } = useSavedProperties();
  const { sections, hasData, loading, refreshing, error, refresh } =
    useHomeData(segment);
  const titles = SEGMENT_TITLES[segment];
  const baseFilters = useMemo(() => segmentFilters(segment), [segment]);
  const isProjects = segment === 'projects';

  const openProperty = useCallback(
    (propertyId: string) =>
      navigation.navigate('PropertyDetails', { propertyId }),
    [navigation],
  );
  const openListings = useCallback(
    (filters: PropertyFilters, title?: string) =>
      navigation.navigate('Listings', {
        filters: { ...baseFilters, ...filters },
        title,
      }),
    [navigation, baseFilters],
  );
  const openProject = useCallback(
    (project: Project) =>
      navigation.navigate('Listings', {
        title: project.name,
        filters: { completion: 'off-plan' },
      }),
    [navigation],
  );
  const openLocation = useCallback(
    (location: Location) =>
      openListings({ location: location.id }, location.name),
    [openListings],
  );

  const quickLinks = useMemo<QuickLink[]>(
    () => [
      {
        key: 'agent',
        label: 'Find an agent',
        icon: UserSearch,
        onPress: () => navigation.navigate('FindAgent'),
      },
      {
        key: 'projects',
        label: 'Browse new projects',
        icon: Building2,
        onPress: () => setSegment('projects'),
      },
    ],
    [navigation],
  );

  const rows = useMemo<HomeRow[]>(
    () =>
      isProjects
        ? sections.projects.map(p => ({
            kind: 'project',
            id: p.id,
            project: p,
          }))
        : sections.justListed.map(p => ({
            kind: 'property',
            id: p.id,
            property: p,
          })),
    [isProjects, sections],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<HomeRow>) => (
      <View style={styles.item}>
        {item.kind === 'project' ? (
          <ProjectCard
            project={item.project}
            showListed
            onPress={openProject}
          />
        ) : (
          <PropertyCard
            property={item.property}
            variant="compact"
            onPress={openProperty}
          />
        )}
      </View>
    ),
    [openProject, openProperty],
  );

  const header = (
    <View style={styles.header}>
      <HomeHero
        segment={segment}
        onSegmentChange={setSegment}
        onSearchPress={() => navigation.navigate('Search')}
        onFilterPress={() =>
          navigation.navigate('Filters', { filters: baseFilters })
        }
      />
      {isProjects ? null : (
        <>
          <CategoryTiles
            categories={categoriesFor(segment)}
            onSelect={(type, label) =>
              openListings({ propertyTypes: [type] }, label)
            }
          />
          <FeaturedCarousel
            title={titles.featured}
            properties={sections.featured}
            savedIds={savedIds}
            onSeeAll={() => openListings({}, titles.featured)}
            onOpen={openProperty}
            onToggleSave={toggle}
          />
        </>
      )}
      {isProjects ? null : (
        <PopularLocations
          locations={sections.popularLocations}
          onSelect={openLocation}
        />
      )}
      {segment === 'buy' ? (
        <>
          <PromoBanner onPress={() => navigation.navigate('Sell')} />
          <ProjectsCarousel
            projects={sections.projects}
            onSeeAll={() => setSegment('projects')}
            onOpen={openProject}
          />
        </>
      ) : null}
      {isProjects ? null : <QuickLinks links={quickLinks} />}
      {rows.length ? (
        <SectionHeader
          title={titles.latest}
          onAction={
            isProjects ? undefined : () => openListings({}, titles.latest)
          }
          style={styles.justListedHeader}
        />
      ) : null}
    </View>
  );

  const status =
    loading && !hasData ? (
      <View style={styles.status}>
        <ActivityIndicator color={colors.primary} />
      </View>
    ) : error && !hasData ? (
      <View style={styles.status}>
        <AppText muted center>
          {error}
        </AppText>
        <AppButton
          title="Try again"
          variant="outline"
          fullWidth={false}
          onPress={refresh}
          style={styles.retry}
        />
      </View>
    ) : (
      <EmptyState
        title="Nothing here yet"
        message="New listings in this category will appear here."
      />
    );

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      <FlatList
        data={rows}
        keyExtractor={item => `${item.kind}-${item.id}`}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={status}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
      />
      <LocationPermissionSheet
        visible={isFocused && locationPermission === 'unknown'}
        onAllow={() => dispatch(setLocationPermission('granted'))}
        onDeny={() => dispatch(setLocationPermission('denied'))}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}
