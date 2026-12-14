import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocalStorage } from './use-local-storage';

const isNumber = (value: unknown): value is number => typeof value === 'number';

beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('useLocalStorage - initialization', () => {
  it('uses initial value when storage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));

    expect(result.current[0]).toBe(0);
  });

  it('loads a stored value', () => {
    localStorage.setItem('count', JSON.stringify(5));

    const { result } = renderHook(() => useLocalStorage('count', 0));

    expect(result.current[0]).toBe(5);
  });

  it('returns initial value when stored JSON is invalid', () => {
    localStorage.setItem('count', '{invalid');

    const { result } = renderHook(() => useLocalStorage('count', 0));

    expect(result.current[0]).toBe(0);
  });

  it('returns initial value when storage reading fails', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    const { result } = renderHook(() => useLocalStorage('count', 0));

    expect(result.current[0]).toBe(0);
  });
});

describe('useLocalStorage - validation', () => {
  it('accepts a stored value when validator returns true', () => {
    localStorage.setItem('count', JSON.stringify(5));

    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    expect(result.current[0]).toBe(5);
  });

  it('uses initial value when validator returns false', () => {
    localStorage.setItem('count', JSON.stringify('five'));

    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    expect(result.current[0]).toBe(0);
  });
});

describe('useLocalStorage - updates', () => {
  it('saves the initial value to storage', () => {
    renderHook(() => useLocalStorage('count', 0));

    expect(localStorage.getItem('count')).toBe('0');
  });

  it('saves updated value to storage', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));

    act(() => {
      result.current[1](5);
    });

    expect(localStorage.getItem('count')).toBe('5');
  });

  it('does not throw when storage writing fails', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable');
    });

    expect(() => renderHook(() => useLocalStorage('count', 0))).not.toThrow();
  });
});
