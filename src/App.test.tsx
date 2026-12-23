import { render, screen } from '@testing-library/react';
import { App } from './App';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the application layout and catalog page', () => {
    render(<App />);

    expect(screen.getByRole('navigation', { name: /main navigation/iu })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: /catalog/iu })).toBeInTheDocument();
  });
});
