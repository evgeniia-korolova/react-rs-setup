import { createLazyFileRoute } from '@tanstack/react-router';
import AboutPage from '../pages/about/AboutPage';

export const Route = createLazyFileRoute('/about')({
  component: AboutPage,
});
