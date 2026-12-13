import { useReducer, useState } from 'react';

import { Icon } from '~components';
import { APP_TITLE } from '~constants';
import { SavedLocations, SearchBar, WeatherCard } from '~layout';
import { savedLocationsReducer } from '~state';
import type { SavedLocation } from '~types';

import './styles/app.css';
import * as S from './styled';

export function App() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);
  const [result] = useState<SavedLocation | null>(null);

  return (
    <S.AppWrap>
      <S.AppHeading as="h1" view="heading-md">
        <span>
          <Icon iconName="logo" width={100} />
        </span>
        {APP_TITLE}
      </S.AppHeading>
      <SearchBar onSearch={() => {}} />
      <S.Results>
        {result?.weather && (
          <WeatherCard
            city={result.name}
            temperature={result.weather.temp}
            code={result.weather.code}
            units={result.units}
          />
        )}
      </S.Results>
      <SavedLocations
        locations={locations}
        onRemove={(id) => dispatch({ type: 'removed', id })}
        onRefetch={() => {}}
      />
    </S.AppWrap>
  );
}
