import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { UnitsSwitcher } from './UnitsSwitcher';

describe('UnitsSwitcher', () => {
  it('marks the current units as pressed', () => {
    const onChange = vi.fn();

    render(<UnitsSwitcher units="metric" onChange={onChange} />);

    expect(screen.getByRole('button', { name: '°C' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '°F' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onChange with the selected units', () => {
    const onChange = vi.fn();

    render(<UnitsSwitcher units="metric" onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: '°F' }));
    expect(onChange).toHaveBeenCalledWith('imperial');

    fireEvent.click(screen.getByRole('button', { name: '°C' }));
    expect(onChange).toHaveBeenCalledWith('metric');
  });
});
