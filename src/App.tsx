import { type ComponentProps } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './router';
import { ThemeProvider } from './providers/theme/ThemeProvider';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole GitHub Explorer here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
interface AppProps {
  router?: ComponentProps<typeof RouterProvider>['router'];
}
export function App({ router: providedRouter = router }: AppProps) {
  return (
    <ThemeProvider>
      <RouterProvider router={providedRouter} />
    </ThemeProvider>
  );
}
