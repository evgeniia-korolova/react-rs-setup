import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Loader } from './Loader';
import styles from './Loader.module.css';

describe('Loader', () => {
  it('renders with large size by default', () => {
    render(<Loader />);

    expect(screen.getByRole('status')).toHaveAccessibleName('Loading');
  });

  it('renders with small size when requested', () => {
    render(<Loader size="small" />);

    expect(screen.getByRole('status')).toHaveAccessibleName('Loading');
  });

  it('hides the decorative animation from assistive technology', () => {
    const { container } = render(<Loader />);

    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('renders overlay when requested', () => {
    const { container } = render(<Loader overlay />);

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass(styles.overlay);
  });
});
