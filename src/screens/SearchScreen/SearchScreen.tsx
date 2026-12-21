import { ChevronLeft, Crosshair } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  SectionList,
  View,
  type ListRenderItemInfo,
  type SectionListRenderItemInfo,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppButton,
  AppText,
  EmptyState,
  ProjectCard,
  SearchBar,
  SegmentedControl,
  appAlert,
  showApiError,
} from '../../components';
import { useAsyncData } from '../../hooks';
import type { TabScreenProps } from '../../navigation/types';
import {
  fetchLocationsService,
  fetchProjectsService,
} from '../../services/catalog.services';
import {
  LocationPermissionDenied,
  getCurrentLocationService,
} from '../../services/location.services';
import { mockRecentSearches } from '../../services/mock';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addRecentSearch } from '../../store/slices/appSlice';
import type { Project } from '../../types';
import { segmentFilters } from '../../utils';
import { useAppTheme } from '../../theme';
import {
  MARKET_SEGMENTS,
  type MarketSegment,
} from '../../constants/appConstants';
import { SearchResultRow } from './components';
import {
  buildSearchSections,
  filterProjects,
  type SearchRow,
  type SearchSection,
} from './data';
import { styles } from './styles';

type Props = TabScreenProps<'Search'>;

export function SearchScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const storedRecent = useAppSelector(state => state.app.recentSearches);
  const recent = storedRecent.length ? storedRecent : mockRecentSearches;
  const [query, setQuery] = useState('');
  const [segment, setSegment] = useState<MarketSegment>('buy');
  const { data: locations } = useAsyncData(fetchLocationsService);
  const { data: projects } = useAsyncData(fetchProjectsService);
  const [locating, setLocating] = useState(false);
  const isProjects = segment === 'projects';
  const matchingProjects = useMemo(
    () => filterProjects(projects ?? [], query),
    [projects, query],
  );

  const sections = useMemo(
    () => buildSearchSections(query, recent, locations ?? []),
    [query, recent, locations],
  );

  const search = useCallback(
    (term: string, title?: string) => {
      const value = term.trim();
      if (!value) {
        return;
      }
      dispatch(addRecentSearch(value));
      navigation.navigate('Listings', {
        filters: { ...segmentFilters(segment), query: value },
        title: title ?? value,
      });
    },
    [dispatch, navigation, segment],
  );

  const onRowPress = useCallback(
    (row: SearchRow) => {
      if (row.kind === 'recent') {
        search(row.term);
        return;
      }
      // Locations filter by slug, which is exact; free text only matches titles.
      dispatch(addRecentSearch(row.location.name));
      navigation.navigate('Listings', {
        filters: { ...segmentFilters(segment), location: row.location.id },
        title: row.location.name,
      });
    },
    [search, dispatch, navigation, segment],
  );

  const searchNearMe = async () => {
    setLocating(true);
    try {
      const near = await getCurrentLocationService();
      navigation.navigate('Listings', {
        filters: { ...segmentFilters(segment), near },
        title: 'Near you',
      });
    } catch (e) {
      if (e instanceof LocationPermissionDenied) {
        appAlert('Location is off', e.message, [
          { text: 'Not now', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]);
      } else {
        showApiError(e, 'We couldn’t find your location. Please try again.');
      }
    } finally {
      setLocating(false);
    }
  };

  const openProject = useCallback(
    (project: Project) =>
      navigation.navigate('Listings', {
        title: project.name,
        filters: { completion: 'off-plan' },
      }),
    [navigation],
  );

  const renderProject = useCallback(
    ({ item }: ListRenderItemInfo<Project>) => (
      <View style={styles.projectItem}>
        <ProjectCard project={item} showListed onPress={openProject} />
      </View>
    ),
    [openProject],
  );

  const renderItem = useCallback(
    ({ item }: SectionListRenderItemInfo<SearchRow, SearchSection>) => (
      <SearchResultRow row={item} onPress={onRowPress} />
    ),
    [onRowPress],
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: SearchSection }) => (
      <AppText
        variant="sectionTitle"
        style={[styles.sectionTitle, { backgroundColor: colors.background }]}
      >
        {section.title}
      </AppText>
    ),
    [colors.background],
  );

  const listHeader = (
    <View style={styles.header}>
      <SegmentedControl
        options={MARKET_SEGMENTS}
        value={segment}
        onChange={setSegment}
      />
      <AppButton
        title="Properties near me"
        icon={Crosshair}
        variant="secondary"
        loading={locating}
        onPress={searchNearMe}
      />
    </View>
  );

  return (
    <View
      style={[
        styles.screen,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={12}
          onPress={() => navigation.navigate('Home')}
        >
          <ChevronLeft size={26} color={colors.textPrimary} strokeWidth={1.8} />
        </Pressable>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          onSubmit={() => search(query)}
          autoFocus
          style={styles.bar}
        />
      </View>
      {isProjects ? (
        <FlatList
          data={matchingProjects}
          keyExtractor={item => item.id}
          renderItem={renderProject}
          ListHeaderComponent={listHeader}
          ItemSeparatorComponent={ProjectSeparator}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.content}
          ListEmptyComponent={
            <EmptyState
              title="No projects found"
              message="Try another project, developer or area."
            />
          }
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={item => item.key}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          stickySectionHeadersEnabled={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={styles.content}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={
            query.trim() ? (
              <AppText muted center style={styles.empty}>
                No locations match “{query.trim()}”. Press search to look
                anyway.
              </AppText>
            ) : null
          }
        />
      )}
    </View>
  );
}

function ProjectSeparator() {
  return <View style={styles.projectSeparator} />;
}
