import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { NotFound } from './app/NotFound';
import { Overview } from './routes/Overview/Overview';
import { SiteDetail } from './routes/SiteDetail/SiteDetail';

/**
 * Two routes, both deep-linkable. The layout route supplies the shared chrome
 * so neither screen has to know about the header.
 */
export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Overview />} />
        <Route path="sites/:siteId" element={<SiteDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
