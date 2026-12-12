import type { UnitsType } from '~types';

export type SearchQuery = {
  city: string;
  units: UnitsType;
};

export type SearchBarProps = {
  onSearch: (query: SearchQuery) => void;
};
