import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDebounce } from './use-debounce';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useDebounce value updates', () => {
  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('react'));

    expect(result.current).toBe('react');
  });

  it('updates the value after the specified delay', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 500), {
      initialProps: { value: 'react' },
    });

    rerender({ value: 'react query' });

    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(result.current).toBe('react');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe('react query');
  });

  it('cancels the previous timer when the value changes again', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 500), {
      initialProps: { value: 'react' },
    });

    rerender({ value: 'react query' });

    act(() => {
      vi.advanceTimersByTime(300);
    });

    rerender({ value: 'react query updated' });

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('react');

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe('react query updated');
  });
});

describe('useDebounce cleanup', () => {
  it('clears the pending timer on unmount', () => {
    const { unmount } = renderHook(() => useDebounce('react'));

    expect(vi.getTimerCount()).toBe(1);

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });
});
