import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect } from 'vitest';

import { UNITS } from '~constants';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('submits the trimmed city with metric units by default', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    await user.type(screen.getByLabelText('City'), '  Berlin  ');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(onSearch).toHaveBeenCalledWith({
      city: 'Berlin',
      units: UNITS.METRIC,
    });
  });

  it('submits the units the user selected', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    await user.type(screen.getByLabelText('City'), 'Paris');
    await user.selectOptions(screen.getByLabelText('Units'), UNITS.IMPERIAL);
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(onSearch).toHaveBeenCalledWith({
      city: 'Paris',
      units: UNITS.IMPERIAL,
    });
  });

  it('submits when Enter is pressed in the city field', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    await user.type(screen.getByLabelText('City'), 'Paris{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith({
      city: 'Paris',
      units: UNITS.METRIC,
    });
  });

  it('does not submit a blank city', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    await user.type(screen.getByLabelText('City'), '   ');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(onSearch).not.toHaveBeenCalled();
  });
});

describe('SearchBar while loading', () => {
  it('ignores submit while loading', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} isLoading />);
    await user.type(screen.getByLabelText('City'), 'Paris{Enter}');
    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
    expect(onSearch).not.toHaveBeenCalled();
  });
});
