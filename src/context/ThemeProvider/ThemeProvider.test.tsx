import { useContext } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { DARK, LIGHT, USE_THEME_MESSAGE } from '~constants';

import { ThemeProvider } from './ThemeProvider';
import { ThemeContext } from '../ThemeContext';

const buttonName = 'Toggle';
const labelText = 'Current theme';
function ThemeConsumer() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(USE_THEME_MESSAGE);
  }

  const { theme, toggleTheme } = context;
  return (
    <>
      <output aria-label={labelText}>{theme}</output>
      <button type="button" onClick={toggleTheme}>
        {buttonName}
      </button>
    </>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it('provides the light theme by default', () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByLabelText(labelText)).toHaveTextContent(LIGHT);
    expect(document.documentElement).toHaveAttribute('data-theme', LIGHT);
  });

  it('toggles the theme and updates the html attribute', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: buttonName }));

    expect(screen.getByLabelText(labelText)).toHaveTextContent(DARK);
    expect(document.documentElement).toHaveAttribute('data-theme', DARK);

    await user.click(screen.getByRole('button', { name: buttonName }));

    expect(screen.getByLabelText('Current theme')).toHaveTextContent(LIGHT);
    expect(document.documentElement).toHaveAttribute('data-theme', LIGHT);
  });
});
