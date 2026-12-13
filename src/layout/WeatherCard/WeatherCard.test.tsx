import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { UNITS } from '~constants';
import { WeatherCard } from './WeatherCard';

describe('WeatherCard', () => {
  it('shows the city and the rounded temperature with the metric symbol', () => {
    render(<WeatherCard city="Minsk" temperature={21.6} code={0} units={UNITS.METRIC} />);
    expect(screen.getByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
    expect(screen.getByText('22°C')).toBeInTheDocument();
  });

  it('uses the imperial symbol when units are imperial', () => {
    render(<WeatherCard city="Boston" temperature={70} code={0} units={UNITS.IMPERIAL} />);
    expect(screen.getByText('70°F')).toBeInTheDocument();
  });

  it('exposes the weather condition as a labelled image', () => {
    render(<WeatherCard city="Minsk" temperature={-5} code={71} units={UNITS.METRIC} />);
    expect(screen.getByLabelText('Snow')).toBeInTheDocument();
  });

  it('falls back to the unknown-weather image for an unmapped code', () => {
    render(<WeatherCard city="Minsk" temperature={5} code={999} units={UNITS.METRIC} />);
    expect(screen.getByLabelText('Unknown weather')).toBeInTheDocument();
  });
});
