import { lazy } from 'react';
import Home from '../pages/Home';

const About = lazy(() => import('../pages/About'));
const Products = lazy(() => import('../pages/Products'));
const Plantation = lazy(() => import('../pages/Plantation'));
const QualityExport = lazy(() => import('../pages/QualityExport'));
const Gallery = lazy(() => import('../pages/Gallery'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

export const ROUTE_PATHS = {
  HOME: '/',
  ABOUT: '/about',
  PRODUCTS: '/products',
  PLANTATION: '/plantation',
  QUALITY_EXPORT: '/quality-export',
  GALLERY: '/gallery',
  CONTACT: '/contact',
  NOT_FOUND: '*',
};

export const appRoutes = [
  { path: ROUTE_PATHS.HOME, element: Home },
  { path: ROUTE_PATHS.ABOUT, element: About },
  { path: ROUTE_PATHS.PRODUCTS, element: Products },
  { path: ROUTE_PATHS.PLANTATION, element: Plantation },
  { path: ROUTE_PATHS.QUALITY_EXPORT, element: QualityExport },
  { path: ROUTE_PATHS.GALLERY, element: Gallery },
  { path: ROUTE_PATHS.CONTACT, element: Contact },
  { path: ROUTE_PATHS.NOT_FOUND, element: NotFound },
];
