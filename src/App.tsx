import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HomePage from '@/pages/HomePage';
import ArticlePage from '@/pages/ArticlePage';
import BusinessCardPage from '@/pages/BusinessCardPage';
import EventPage from '@/pages/EventPage';
import EventsArchivePage from '@/pages/EventsArchivePage';
import TerritoryPage from '@/pages/TerritoryPage';
import CommercialLandingPage from '@/pages/CommercialLandingPage';
import AnnouncementsPage from '@/pages/AnnouncementsPage';
import NewsArchivePage from '@/pages/NewsArchivePage';
import BusinessesArchivePage from '@/pages/BusinessesArchivePage';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

const router = createBrowserRouter([
  { path: '/', element: <Layout><HomePage /></Layout> },
  { path: 'articolo/:slug', element: <Layout><ArticlePage /></Layout> },
  { path: 'attivita', element: <Layout><BusinessesArchivePage /></Layout> },
  { path: 'attivita/:slug', element: <Layout><BusinessCardPage /></Layout> },
  { path: 'evento/:slug', element: <Layout><EventPage /></Layout> },
  { path: 'eventi', element: <Layout><EventsArchivePage /></Layout> },
  { path: 'territorio/:slug', element: <Layout><TerritoryPage /></Layout> },
  { path: 'per-le-attivita', element: <Layout><CommercialLandingPage /></Layout> },
  { path: 'annunci', element: <Layout><AnnouncementsPage /></Layout> },
  { path: 'news', element: <Layout><NewsArchivePage /></Layout> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}