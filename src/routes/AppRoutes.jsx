import { Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '../components/layout/PageTransition';
import PageLoader from '../components/ui/PageLoader';
import { appRoutes } from './routeConfig';

function RouteView({ children }) {
  return (
    <PageTransition>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </PageTransition>
  );
}

export default function AppRoutes({ onExitComplete }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
      <Routes location={location} key={location.pathname}>
        {appRoutes.map(({ path, element: Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <RouteView>
                <Component />
              </RouteView>
            }
          />
        ))}
      </Routes>
    </AnimatePresence>
  );
}
