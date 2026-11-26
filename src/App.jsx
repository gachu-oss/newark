import React, { useEffect, useLayoutEffect, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import useRevealOnScroll from './hooks/useRevealOnScroll';
import {
  WhoWeArePage,
  OurStoryPage,
  LoanProductPage,
  BranchesPage,
  GalleryPage,
  CareersPage,
  ContactsPage,
  BlogsPage,
  PartnersPage,
  LegalPage,
  prefetchAllRoutes,
} from './routes';

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    // Bypass html { scroll-behavior: smooth } so page transitions snap to top immediately
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 bg-mesh-navy pt-24">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-secondary-400 animate-spin" />
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Loading</span>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  useRevealOnScroll(location.pathname);

  // Quietly warm secondary route chunks during browser idle time for zero-latency navigation
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => prefetchAllRoutes(), { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => prefetchAllRoutes(), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<Navigate to="/about/who-we-are" replace />} />
            <Route path="/about/who-we-are" element={<WhoWeArePage />} />
            <Route path="/about/story" element={<OurStoryPage />} />

            <Route path="/products" element={<Navigate to="/products/imarisha" replace />} />
            <Route path="/products/:productId" element={<LoanProductPage />} />

            <Route path="/branches" element={<BranchesPage />} />

            <Route path="/gallery" element={<Navigate to="/gallery/all-media" replace />} />
            <Route path="/gallery/:tab" element={<GalleryPage />} />

            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/:jobId" element={<CareersPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />

            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/sitemap" element={<Navigate to="/branches" replace />} />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
