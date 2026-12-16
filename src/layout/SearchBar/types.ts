import type { SearchQuery } from '~types';

export type SearchBarProps = {
  onSearch: (query: SearchQuery) => void;
  isLoading?: boolean;
};
