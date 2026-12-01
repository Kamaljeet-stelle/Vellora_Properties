import type { Option } from '../../types';

export type PickerKey = 'currency' | 'areaUnit' | 'frequency';

export const pickerTitles: Record<PickerKey, string> = {
  currency: 'Currency',
  areaUnit: 'Area unit',
  frequency: 'Frequency',
};

export function labelOf(options: Option[] | undefined, value: string) {
  return options?.find(o => o.value === value)?.label ?? (value || undefined);
}

export function alertsMessage(searchCount: number) {
  return searchCount
    ? `Apply one alert frequency to all ${searchCount} saved searches.`
    : 'Save a search first, then you can set alerts for all of them here.';
}
