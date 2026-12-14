import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocalStorage } from './useLocalStorage';

const KEY = 'test-key';
const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'number');
const isNumber = (value: unknown): value is number => typeof value === 'number';

beforeEach(() => localStorage.clear());
afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('useLocalStorage', () => {
  it('writes the value back after it changes 1 → 2 → 1', () => {
    const first = renderHook(() => useLocalStorage(KEY, 1, isNumber));

    act(() => first.result.current[1](2));
    act(() => first.result.current[1](1));
    first.unmount();

    const reloaded = renderHook(() => useLocalStorage(KEY, 0, isNumber));
    expect(reloaded.result.current[0]).toBe(1);
  });

  it('returns the fallback when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));
    expect(result.current[0]).toEqual([1]);
  });

  it('reads a valid stored value', () => {
    localStorage.setItem(KEY, JSON.stringify([2, 3]));
    const { result } = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));
    expect(result.current[0]).toEqual([2, 3]);
  });

  it('writes the new value to storage', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));
    act(() => result.current[1]([4]));
    expect(JSON.parse(localStorage.getItem(KEY) ?? 'null')).toEqual([4]);
  });

  it('falls back when the stored value is broken or invalid', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem(KEY, '{broken');
    const broken = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));
    expect(broken.result.current[0]).toEqual([1]);

    localStorage.setItem(KEY, JSON.stringify(['x']));
    const invalid = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));
    expect(invalid.result.current[0]).toEqual([1]);

    expect(error).toHaveBeenCalledTimes(2);
  });
});

describe('useLocalStorage errors', () => {
  it('reports broken data and keeps it in storage until the user edits', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem(KEY, '{broken');

    const { result } = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));

    expect(result.current[0]).toEqual([1]);
    expect(error).toHaveBeenCalled();
    expect(localStorage.getItem(KEY)).toBe('{broken');
  });

  it('reports a failed write and keeps the value in memory', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    const { result } = renderHook(() => useLocalStorage(KEY, [1], isNumberArray));

    act(() => result.current[1]([4]));

    expect(result.current[0]).toEqual([4]);
    expect(error).toHaveBeenCalled();
  });
});
