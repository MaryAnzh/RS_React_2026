import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useTheme } from './useTheme';
import { USE_THEME_MESSAGE } from '~constants';

describe('Hook: useTheme', () => {
  it('throws outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(USE_THEME_MESSAGE);
  });
});
