import { useEffect, useState } from 'react';
import type { SearchQuery } from '~layout';
import { loadWeather, type SearchState } from '~state';

export function useWeatherSearch() {
  const [query, setQuery] = useState<SearchQuery | null>(null);
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    loadWeather(query.city, query.units, controller.signal).then((result) => {
      if (!controller.signal.aborted) setSearch(result);
    });
    return () => controller.abort();
  }, [query]);

  const handleSearch = (next: SearchQuery) => {
    setSearch({ status: 'loading' });
    setQuery(next);
  };

  return { search, handleSearch };
}
