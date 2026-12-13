import { useEffect, useReducer, useState } from 'react';

import { Icon } from '~components';
import { APP_TITLE } from '~constants';
import { SavedLocations, SearchBar, WeatherCard, type SearchQuery } from '~layout';
import { savedLocationsReducer } from '~state';

import './styles/app.css';
import * as S from './styled';
import { loadWeather, type SearchState } from './state/search';

export function App() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);
  const [query, setQuery] = useState<SearchQuery | null>(null);
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });

  const handleSearch = (next: SearchQuery) => {
    setSearch({ status: 'loading' });
    setQuery(next);
  };

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    loadWeather(query.city, query.units, controller.signal).then((result) => {
      if (!controller.signal.aborted) setSearch(result);
    });
    return () => controller.abort();
  }, [query]);

  return (
    <S.AppWrap>
      <S.AppHeading as="h1" view="heading-md">
        <Icon iconName="logo" width={100} />
        {APP_TITLE}
      </S.AppHeading>
      <SearchBar onSearch={handleSearch} />
      {search.status === 'loading' && <output>Loading…</output>}
      {search.status === 'error' && <p role="alert">{search.message}</p>}
      {search.status === 'success' && (
        <WeatherCard
          city={search.city}
          temperature={search.weather.temp}
          code={search.weather.code}
          units={search.units}
        />
      )}
      <SavedLocations
        locations={locations}
        onRemove={(id) => dispatch({ type: 'removed', id })}
        onRefetch={() => {}}
      />
    </S.AppWrap>
  );
}
