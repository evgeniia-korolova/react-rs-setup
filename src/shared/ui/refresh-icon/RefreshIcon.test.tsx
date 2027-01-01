import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RefreshIcon } from './RefreshIcon';
import styles from './RefreshIcon.module.css';

describe('RefreshIcon', () => {
  it('renders an SVG icon with animation disabled', () => {
    const { container } = render(<RefreshIcon isSpinning={false} />);

    const icon = container.querySelector('svg');

    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).not.toHaveClass(styles.spinning);
  });

  it('applies the spinning class when isSpinning is true', () => {
    const { container } = render(<RefreshIcon isSpinning />);

    expect(container.querySelector('svg')).toHaveClass(styles.spinning);
  });
});
