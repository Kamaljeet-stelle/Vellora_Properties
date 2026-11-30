import { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import {
  AppButton,
  AppText,
  SegmentedControl,
  SheetScreen,
  TextField,
  Toggle,
} from '../../components';
import { AMENITIES } from '../../constants/appConstants';
import { useAsyncData, useDebouncedValue } from '../../hooks';
import type { RootStackScreenProps } from '../../navigation/types';
import { countPropertiesService } from '../../services/property.services';
import { ChipGroup, FilterSection, PriceRange } from './components';
import {
  BATHROOM_OPTIONS,
  BEDROOM_OPTIONS,
  CATEGORY_OPTIONS,
  COMPLETION_OPTIONS,
  FURNISHING_OPTIONS,
  typeOptions,
} from './data';
import { useFilterDraft } from './hooks/useFilterDraft';
import { styles } from './styles';

type Props = RootStackScreenProps<'Filters'>;

const AMENITY_OPTIONS = AMENITIES.map(a => ({ value: a, label: a }));

export function FiltersScreen({ navigation, route }: Props) {
  const initial = useMemo(
    () => route.params?.filters ?? {},
    [route.params?.filters],
  );
  const { draft, ...set } = useFilterDraft(initial);
  // Server-side count, re-asked once the draft stops changing.
  const draftKey = useDebouncedValue(JSON.stringify(draft), 400);
  const { data: count, loading: counting } = useAsyncData(
    () => countPropertiesService(JSON.parse(draftKey)),
    draftKey,
  );
  const types = useMemo(() => typeOptions(draft.category), [draft.category]);

  const onShow = () =>
    navigation.popTo('Listings', { filters: draft }, { merge: true });

  return (
    <SheetScreen
      title="Filters"
      footer={
        <View style={styles.footer}>
          <AppButton
            title="Reset"
            variant="light"
            onPress={set.reset}
            style={styles.flex}
          />
          <AppButton
            title={
              count == null || counting
                ? 'Show properties'
                : `Show ${count} properties`
            }
            onPress={onShow}
            style={styles.flex}
          />
        </View>
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SegmentedControl
          options={CATEGORY_OPTIONS}
          value={draft.category ?? 'all'}
          onChange={set.setCategory}
        />
        <FilterSection title="Property Type">
          <ChipGroup
            options={types}
            selected={draft.propertyTypes}
            onToggle={set.toggleType}
          />
        </FilterSection>
        <FilterSection title="Price (AED)">
          <PriceRange
            min={draft.minPrice}
            max={draft.maxPrice}
            onChangeMin={set.setMinPrice}
            onChangeMax={set.setMaxPrice}
          />
        </FilterSection>
        <FilterSection title="Bedrooms">
          <ChipGroup
            options={BEDROOM_OPTIONS}
            selected={draft.bedrooms}
            onToggle={set.toggleBedroom}
          />
        </FilterSection>
        <FilterSection title="Bathrooms">
          <ChipGroup
            options={BATHROOM_OPTIONS}
            selected={draft.bathrooms}
            onToggle={set.toggleBathroom}
          />
        </FilterSection>
        <FilterSection title="Area (SQ FT)">
          <View style={styles.row}>
            <TextField
              placeholder="Min"
              keyboardType="number-pad"
              value={draft.minArea != null ? String(draft.minArea) : ''}
              onChangeText={set.setMinArea}
              containerStyle={styles.flex}
            />
            <TextField
              placeholder="Max"
              keyboardType="number-pad"
              value={draft.maxArea != null ? String(draft.maxArea) : ''}
              onChangeText={set.setMaxArea}
              containerStyle={styles.flex}
            />
          </View>
        </FilterSection>
        <FilterSection title="Completion Status">
          <SegmentedControl
            options={COMPLETION_OPTIONS}
            value={draft.completion ?? 'all'}
            onChange={set.setCompletion}
          />
        </FilterSection>
        <FilterSection title="Furnishing">
          <SegmentedControl
            options={FURNISHING_OPTIONS}
            value={draft.furnishing ?? 'any'}
            onChange={set.setFurnishing}
          />
        </FilterSection>
        <FilterSection title="Amenities">
          <ChipGroup
            options={AMENITY_OPTIONS}
            selected={draft.amenities}
            onToggle={set.toggleAmenity}
          />
        </FilterSection>
        <FilterSection title="Keywords">
          <TextField
            placeholder="e.g. sea view, upgraded"
            value={draft.keywords ?? ''}
            onChangeText={set.setKeywords}
            autoCapitalize="none"
            returnKeyType="done"
          />
        </FilterSection>
        <FilterSection title="Listing Quality">
          <View style={styles.toggleRow}>
            <AppText muted>Verified listings only</AppText>
            <Toggle
              value={!!draft.verifiedOnly}
              onValueChange={set.setVerifiedOnly}
              label="Verified listings only"
            />
          </View>
        </FilterSection>
      </ScrollView>
    </SheetScreen>
  );
}
