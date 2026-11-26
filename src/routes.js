import { lazy } from 'react';

const loadWhoWeArePage = () => import('./pages/WhoWeArePage');
const loadOurStoryPage = () => import('./pages/OurStoryPage');
const loadLoanProductPage = () => import('./pages/LoanProductPage');
const loadBranchesPage = () => import('./pages/BranchesPage');
const loadGalleryPage = () => import('./pages/GalleryPage');
const loadCareersPage = () => import('./pages/CareersPage');
const loadContactsPage = () => import('./pages/ContactsPage');
const loadBlogsPage = () => import('./pages/BlogsPage');
const loadLegalAndPartnersPage = () => import('./pages/LegalAndPartnersPage');

const ROUTE_LOADERS = {
  '/about/who-we-are': loadWhoWeArePage,
  '/about/story': loadOurStoryPage,
  '/products': loadLoanProductPage,
  '/branches': loadBranchesPage,
  '/gallery': loadGalleryPage,
  '/careers': loadCareersPage,
  '/contacts': loadContactsPage,
  '/blogs': loadBlogsPage,
  '/partners': loadLegalAndPartnersPage,
  '/legal': loadLegalAndPartnersPage,
};

const prefetchedLoaders = new Set();

function resolveLoader(path) {
  if (!path || path === '/') return null;
  const clean = path.split('?')[0].split('#')[0];
  if (clean.startsWith('/about/story')) return loadOurStoryPage;
  if (clean.startsWith('/about')) return loadWhoWeArePage;
  if (clean.startsWith('/products')) return loadLoanProductPage;
  if (clean.startsWith('/branches') || clean === '/sitemap') return loadBranchesPage;
  if (clean.startsWith('/gallery')) return loadGalleryPage;
  if (clean.startsWith('/careers')) return loadCareersPage;
  if (clean.startsWith('/contacts')) return loadContactsPage;
  if (clean.startsWith('/blogs')) return loadBlogsPage;
  if (clean.startsWith('/partners') || clean.startsWith('/privacy') || clean.startsWith('/terms')) {
    return loadLegalAndPartnersPage;
  }
  return null;
}

export function prefetchRoute(path) {
  const loader = resolveLoader(path);
  if (!loader || prefetchedLoaders.has(loader)) return;
  prefetchedLoaders.add(loader);
  loader().catch(() => {
    prefetchedLoaders.delete(loader);
  });
}

export function prefetchAllRoutes() {
  Object.values(ROUTE_LOADERS).forEach((loader) => {
    if (prefetchedLoaders.has(loader)) return;
    prefetchedLoaders.add(loader);
    loader().catch(() => {
      prefetchedLoaders.delete(loader);
    });
  });
}

export const WhoWeArePage = lazy(loadWhoWeArePage);
export const OurStoryPage = lazy(loadOurStoryPage);
export const LoanProductPage = lazy(loadLoanProductPage);
export const BranchesPage = lazy(loadBranchesPage);
export const GalleryPage = lazy(loadGalleryPage);
export const CareersPage = lazy(loadCareersPage);
export const ContactsPage = lazy(loadContactsPage);
export const BlogsPage = lazy(loadBlogsPage);
export const PartnersPage = lazy(() =>
  loadLegalAndPartnersPage().then((m) => ({ default: m.PartnersPage }))
);
export const LegalPage = lazy(() =>
  loadLegalAndPartnersPage().then((m) => ({ default: m.LegalPage }))
);
