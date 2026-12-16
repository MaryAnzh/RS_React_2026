import type { UnitsType } from '~types';

export type WeatherCardProps = {
  city: string;
  temperature: number;
  code: number;
  units: UnitsType;
};
