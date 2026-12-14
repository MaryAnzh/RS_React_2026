import { Button, Icon, Typography } from '~components';
import { APP_TITLE } from '~constants';
import { SavedLocations, SearchBar, WeatherCard, ErrorBoundary, WeatherCardWrap } from '~layout';
import { buildSavedLocation } from '~state';
import { useWeatherSearch, useSavedLocations } from '~hooks';

import './styles/app.css';
import * as S from './styled';
import { useState } from 'react';

function ThrowOnRender(): never {
  throw new Error('Test error: thrown during render');
}

function AppHeading() {
  const [crash, setCrash] = useState(false);

  return (
    <>
      <S.AppHeading as="h1" view="heading-md">
        <Icon iconName="logo" width={100} />
        {APP_TITLE}
      </S.AppHeading>
      <Button text="Break the app" onClick={() => setCrash(true)} />
      {crash && <ThrowOnRender />}
    </>
  );
}

export function App() {
  const [locations, dispatch] = useSavedLocations();
  const { search, handleSearch } = useWeatherSearch();

  const found =
    search.status === 'success'
      ? buildSavedLocation(search.place, search.units, search.weather)
      : null;
  const isSaved = found !== null && locations.some((item) => item.id === found.id);

  return (
    <S.AppWrap>
      <AppHeading />
      <SearchBar onSearch={handleSearch} isLoading={search.status === 'loading'} />
      {search.status === 'loading' && (
        <WeatherCardWrap>
          <Typography as="output">Loading…</Typography>
        </WeatherCardWrap>
      )}
      {search.status === 'error' && (
        <WeatherCardWrap>
          <Typography as="p" role="alert">
            {search.message}
          </Typography>
        </WeatherCardWrap>
      )}
      {search.status === 'success' && (
        <ErrorBoundary title="Could not show the weather">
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
        </ErrorBoundary>
      )}
      <ErrorBoundary title="Could not show saved locations">
        <SavedLocations locations={locations} dispatch={dispatch} />
      </ErrorBoundary>
    </S.AppWrap>
  );
}
