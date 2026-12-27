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

  it('offers the light theme while dark is active', async () => {
    const user = userEvent.setup();

    vi.mocked(useTheme).mockReturnValue({ theme: DARK, toggleTheme });

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: TOGGLE_THEME });

    expect(button).toHaveAttribute('title', `Go to ${LIGHT} theme`);
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);

    expect(toggleTheme).toHaveBeenCalledOnce();
  });

  it('offers the dark theme while light is active', () => {
    vi.mocked(useTheme).mockReturnValue({ theme: LIGHT, toggleTheme });

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: TOGGLE_THEME });

    expect(button).toHaveAttribute('title', `Go to ${DARK} theme`);
    expect(button).toHaveAttribute('aria-pressed', 'true');
  });
});
