import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Loader } from './Loader';

describe('Loader', () => {
  it('renders with large size by default', () => {
    const { container } = render(<Loader />);

    expect(container.querySelector('.loader')).toHaveClass('loader', 'loader--large');
  });

  it('renders with small size when requested', () => {
    const { container } = render(<Loader size="small" />);

    expect(container.querySelector('.loader')).toHaveClass('loader', 'loader--small');
  });

  it('hides the decorative loader from assistive technology', () => {
    const { container } = render(<Loader />);

    expect(container.querySelector('.loader')).toHaveAttribute('aria-hidden', 'true');
  });
});
