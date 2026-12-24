import { RouterProvider } from 'react-router';
import { createAppRouter } from './router';
import { useState, type ComponentProps } from 'react';

interface AppProps {
  router?: ComponentProps<typeof RouterProvider>['router'];
}
export function App({ router: providedRouter }: AppProps) {
  const [router] = useState(() => providedRouter ?? createAppRouter());
  return <RouterProvider router={router} />;
}
