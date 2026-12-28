import { renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { useEscapeKey } from './useEscapeKey';

describe('useEscapeKey', () => {
  it('calls callback when Escape is pressed while active', async () => {
    const user = userEvent.setup();
    const onEscape = vi.fn();

    renderHook(() => useEscapeKey(true, onEscape));

    await user.keyboard('{Escape}');

    expect(onEscape).toHaveBeenCalledOnce();
  });

  it('does not call callback when inactive', async () => {
    const user = userEvent.setup();
    const onEscape = vi.fn();

    renderHook(() => useEscapeKey(false, onEscape));

    await user.keyboard('{Escape}');

    expect(onEscape).not.toHaveBeenCalled();
  });

  it('removes event listener when deactivated', async () => {
    const user = userEvent.setup();
    const onEscape = vi.fn();

    const { rerender } = renderHook(({ isActive }) => useEscapeKey(isActive, onEscape), {
      initialProps: { isActive: true },
    });

    rerender({ isActive: false });

    await user.keyboard('{Escape}');

    expect(onEscape).not.toHaveBeenCalled();
  });

  it('does not call callback for other keys', async () => {
    const user = userEvent.setup();
    const onEscape = vi.fn();

    renderHook(() => useEscapeKey(true, onEscape));

    await user.keyboard('{Enter}');

    expect(onEscape).not.toHaveBeenCalled();
  });
});
