import type { IconPickerType } from './props';
import type { UnitsType } from './units';

export type WeatherCondition = {
  icon: IconPickerType;
  label: string;
};

export type SearchQuery = {
  city: string;
  units: UnitsType;
};
