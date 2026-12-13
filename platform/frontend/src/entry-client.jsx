/**
 * src/entry-client.jsx
 * Ponto de entrada no browser: hidrata HTML pré-renderizado (ou monta em dev).
 */
import '@fontsource-variable/archivo';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from './routes.jsx';

const hydrationData =
  typeof window !== 'undefined' ? window.__staticRouterHydrationData : undefined;

const router = createBrowserRouter(routes, hydrationData ? { hydrationData } : undefined);
const container = document.getElementById('root');

const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

if (container && container.hasChildNodes() && !container.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(container, app);
} else if (container) {
  createRoot(container).render(app);
}
