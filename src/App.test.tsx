import { render, screen } from '@testing-library/react';
import { App } from './App';
import { QueryProvider } from './providers/query/QueryProvider';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <QueryProvider>
        <App />
      </QueryProvider>,
    );
    expect(screen.getByRole('heading', { name: /github explorer/iu })).toBeInTheDocument();
  });
});
