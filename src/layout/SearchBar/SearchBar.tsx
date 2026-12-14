import { useState, type SubmitEvent } from 'react';
import { UNITS } from '~constants';
import type { UnitsType } from '~types';

import type { SearchBarProps } from './types';
import * as S from './styled';
import { Input } from '../../components/ui';

const isUnits = (value: string): value is UnitsType =>
  value === UNITS.METRIC || value === UNITS.IMPERIAL;

export function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<UnitsType>(UNITS.METRIC);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedCity = city.trim();
    if (isLoading || !trimmedCity) return;
    onSearch({ city: trimmedCity, units });
  };

  return (
    <S.SearchForm onSubmit={handleSubmit}>
      <S.InputSlot>
        <Input
          id="city"
          label="City"
          value={city}
          onChange={setCity}
          placeholder="e.g. Minsk"
          autoComplete="off"
        />
      </S.InputSlot>
      <S.UnitsSelect
        aria-label="Units"
        value={units}
        onChange={(event) => {
          const next = event.target.value;
          if (isUnits(next)) setUnits(next);
        }}
      >
        <option value={UNITS.METRIC}>°C</option>
        <option value={UNITS.IMPERIAL}>°F</option>
      </S.UnitsSelect>
      <S.SubmitButton
        type="submit"
        text="Search"
        colorVariant="ACCENT"
        size="LG"
        disabled={isLoading}
      />
    </S.SearchForm>
  );
}
