import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('renders the page headings', () => {
    render(<AboutPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'My name is Evgeniia Korolova.',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'I am a Frontend Developer',
      }),
    ).toBeInTheDocument();
  });

  it('renders the author information', () => {
    render(<AboutPage />);

    expect(
      screen.getByText(/Specializing in building robust Angular applications/u),
    ).toBeInTheDocument();

    expect(screen.getByText(/Currently expanding my expertise in React/u)).toBeInTheDocument();
  });

  it('renders the avatar and RS School course link', () => {
    render(<AboutPage />);

    expect(screen.getByRole('img', { name: 'Evgeniia Korolova' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'RS School React Course' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
