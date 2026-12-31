import { act, renderHook } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { useRepositorySearchParams } from './use-repository-search-params';

function createWrapper(initialEntry: string) {
  return function Wrapper({ children }: PropsWithChildren) {
    return <MemoryRouter initialEntries={[initialEntry]}>{children}</MemoryRouter>;
  };
}

describe('useRepositorySearchParams', () => {
  it('returns default values when URL parameters are missing', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/'),
    });

    expect(result.current.searchTerm).toBe('');
    expect(result.current.page).toBe(1);
  });

  it('reads search parameters from URL', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/?query=react&page=3'),
    });

    expect(result.current.searchTerm).toBe('react');
    expect(result.current.page).toBe(3);
  });

  it.each(['0', '-1', 'abc', '1.5'])(
    'returns page 1 when URL contains invalid page "%s"',
    (page) => {
      const { result } = renderHook(() => useRepositorySearchParams(), {
        wrapper: createWrapper(`/?query=react&page=${page}`),
      });

      expect(result.current.page).toBe(1);
    },
  );

  it('removes search parameters when search term is empty', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/?query=react&page=3'),
    });

    act(() => {
      result.current.setSearchTerm('');
    });

    expect(result.current.searchTerm).toBe('');
    expect(result.current.page).toBe(1);
  });
});

describe('updating params', () => {
  it('updates search term and resets page', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/?query=react&page=3'),
    });

    act(() => {
      result.current.setSearchTerm('typescript');
    });

    expect(result.current.searchTerm).toBe('typescript');
    expect(result.current.page).toBe(1);
  });

  it('updates page while preserving search term', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/?query=react'),
    });

    act(() => {
      result.current.setPage(3);
    });

    expect(result.current.searchTerm).toBe('react');
    expect(result.current.page).toBe(3);
  });

  it('removes page parameter when navigating to the first page', () => {
    const { result } = renderHook(() => useRepositorySearchParams(), {
      wrapper: createWrapper('/?query=react&page=3'),
    });

    act(() => {
      result.current.setPage(1);
    });

    expect(result.current.page).toBe(1);
  });
});
