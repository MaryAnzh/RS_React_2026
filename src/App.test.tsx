import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { APP_TITLE } from '~constants';
import { App } from './App';

describe('App', () => {
  it('renders the app title as the main heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: APP_TITLE })).toBeInTheDocument();
  });

  it('renders the search form', () => {
    render(<App />);
    expect(screen.getByRole('textbox', { name: 'City' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Units' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });
});
