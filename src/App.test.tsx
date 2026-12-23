import { render, screen } from '@testing-library/react';
import { App } from './App';
import { APP_TITLE } from '~constants';
import { ThemeProvider } from '~context';

const app = (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

describe('App', () => {
  it('renders the starting heading', () => {
    render(app);

    expect(screen.getByRole('heading', { name: APP_TITLE })).toBeInTheDocument();
  });
});
