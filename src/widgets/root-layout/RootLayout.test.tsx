import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router';
import { RootLayout } from './RootLayout';
import styles from './RootLayout.module.css';

function renderRootLayout(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<div />} />
          <Route path="about" element={<div />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('RootLayout', () => {
  it('marks Home as active on the home page', () => {
    renderRootLayout('/');

    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(styles.active);
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveClass(styles.active);
  });

  it('marks About as active on the about page', () => {
    renderRootLayout('/about');

    expect(screen.getByRole('link', { name: 'About' })).toHaveClass(styles.active);
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass(styles.active);
  });
});
