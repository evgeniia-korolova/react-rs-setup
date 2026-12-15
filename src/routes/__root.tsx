import * as React from 'react';
import { Link, Outlet, createRootRoute } from '@tanstack/react-router';
import { NotFoundPage } from '../pages/not-found/NotFoundPage';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  return (
    <React.Fragment>
      <div className="p-2 flex gap-2 text-lg">
        <Link
          to="/"
          activeProps={{
            className: 'font-bold',
          }}
          activeOptions={{ exact: true }}
        >
          Home
        </Link>{' '}
        <Link
          to="/about"
          activeProps={{
            className: 'font-bold',
          }}
        >
          About
        </Link>{' '}
      </div>
      <hr />
      <Outlet />
    </React.Fragment>
  );
}
