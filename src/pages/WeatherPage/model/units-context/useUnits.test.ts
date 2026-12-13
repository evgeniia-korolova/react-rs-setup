import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { UnitsContext } from './UnitsContext';
import { useUnits } from './useUnits';
import { createElement, type ReactNode } from 'react';

describe('useUnits', () => {
  it('returns the units context when used within a Provider', () => {
    const contextValue = {
      units: 'metric' as const,
      setUnits: () => {},
    };

    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(UnitsContext.Provider, { value: contextValue }, children);

    const { result } = renderHook(() => useUnits(), { wrapper });

    expect(result.current).toBe(contextValue);
  });

  it('throws an error when used outside UnitsContext.Provider', () => {
    expect(() => renderHook(() => useUnits())).toThrow(
      'useUnits must be used within UnitsContext.Provider',
    );
  });
});
