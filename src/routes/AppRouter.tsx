import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import PageLoader from '@/components/common/PageLoader';

const LoginPage = lazy(() => import('@/pages/Login/LoginPage'));
const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage'));
const AnalyticsPage = lazy(() => import('@/pages/Analytics/AnalyticsPage'));
const UsersPage = lazy(() => import('@/pages/Users/UsersPage'));
const UserCreatePage = lazy(() => import('@/pages/Users/UserCreatePage'));
const UserEditPage = lazy(() => import('@/pages/Users/UserEditPage'));
const ProductsPage = lazy(() => import('@/pages/Products/ProductsPage'));
const OrdersPage = lazy(() => import('@/pages/Orders/OrdersPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

const withSuspense = (node: React.ReactNode) => <Suspense fallback={<PageLoader />}>{node}</Suspense>;

export const router = createBrowserRouter([
  {
    path: '/login',
    element: withSuspense(<LoginPage />),
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout>
          <Outlet />
        </MainLayout>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: withSuspense(<DashboardPage />) },
      { path: 'analytics', element: withSuspense(<AnalyticsPage />) },
      { path: 'users', element: withSuspense(<UsersPage />) },
      { path: 'users/create', element: withSuspense(<UserCreatePage />) },
      { path: 'users/:id/edit', element: withSuspense(<UserEditPage />) },
      { path: 'products', element: withSuspense(<ProductsPage />) },
      { path: 'orders', element: withSuspense(<OrdersPage />) },
    ],
  },
  { path: '*', element: withSuspense(<NotFoundPage />) },
]);
