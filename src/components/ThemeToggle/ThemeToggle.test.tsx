import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DARK, LIGHT, TOGGLE_THEME } from '~constants';
import { useTheme } from '~hooks';
import { ThemeToggle } from './ThemeToggle';

vi.mock('~hooks', () => ({
  useTheme: vi.fn(),
}));

describe('ThemeToggle', () => {
  const toggleTheme = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders light theme state and toggles on click', async () => {
    const user = userEvent.setup();

    vi.mocked(useTheme).mockReturnValue({
      theme: LIGHT,
      toggleTheme,
    });

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: TOGGLE_THEME });

    expect(button).toHaveTextContent(DARK);
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);

    expect(toggleTheme).toHaveBeenCalledOnce();
  });

  it('renders dark theme state', () => {
    vi.mocked(useTheme).mockReturnValue({
      theme: DARK,
      toggleTheme,
    });

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: TOGGLE_THEME });

    expect(button).toHaveTextContent(LIGHT);
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });
});
