import { useReducer } from 'react';

import { Button, Icon } from '~components';
import { APP_TITLE } from '~constants';
import { SavedLocations, SearchBar, WeatherCard } from '~layout';
import { buildSavedLocation, savedLocationsReducer } from '~state';
import { useWeatherSearch } from '~hooks';

import './styles/app.css';
import * as S from './styled';

function AppHeading() {
  return (
    <S.AppHeading as="h1" view="heading-md">
      <Icon iconName="logo" width={100} />
      {APP_TITLE}
    </S.AppHeading>
  );
}

export function App() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);
  const { search, handleSearch } = useWeatherSearch();

  const found =
    search.status === 'success'
      ? buildSavedLocation(search.place, search.units, search.weather)
      : null;
  const isSaved = found !== null && locations.some((item) => item.id === found.id);

  return (
    <S.AppWrap>
      <AppHeading />
      <SearchBar onSearch={handleSearch} />
      {search.status === 'loading' && <output>Loading…</output>}
      {search.status === 'error' && <p role="alert">{search.message}</p>}
      {search.status === 'success' && (
        <>
          <WeatherCard
            city={search.place.name}
            temperature={search.weather.temp}
            code={search.weather.code}
            units={search.units}
          />
          <Button
            text={isSaved ? 'Already saved' : 'Save'}
            disabled={isSaved}
            onClick={() => found && dispatch({ type: 'added', location: found })}
          />
        </>
      )}
      <SavedLocations locations={locations} dispatch={dispatch} />
    </S.AppWrap>
  );
}
