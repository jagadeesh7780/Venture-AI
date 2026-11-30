import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthLayout from './layouts/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

const SignUpPage = lazy(() => import('./pages/SignUpPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const CreateBusiness = lazy(() => import('./pages/CreateBusiness'));
const MyBusinesses = lazy(() => import('./pages/MyBusinesses'));
const EditBusiness = lazy(() => import('./pages/EditBusiness'));
const AIAnalysisPage = lazy(() => import('./pages/AIAnalysisPage'));
const DigitalTwinPage = lazy(() => import('./pages/DigitalTwinPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const ReportsHubPage = lazy(() => import('./pages/ReportsHubPage'));
const OperationsHubPage = lazy(() => import('./pages/OperationsHubPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-10 h-10 rounded-full border-4 border-blue-200 border-t-[#1D4ED8] animate-spin" />
  </div>
);

export const App = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
      {/* Public Landing / Home Page (First page of the project) */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<LandingPage />} />

      {/* Public Authentication Routes */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Route>
      </Route>

      {/* Protected Application Routes (Dashboard & Business Operations) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/create" element={<CreateBusiness />} />
          <Route path="/dashboard/businesses" element={<MyBusinesses />} />
          <Route path="/dashboard/businesses/:id" element={<AIAnalysisPage />} />
          <Route path="/dashboard/businesses/:id/edit" element={<EditBusiness />} />
          <Route path="/dashboard/businesses/:id/analysis" element={<AIAnalysisPage />} />
          <Route path="/dashboard/businesses/:id/digital-twin" element={<DigitalTwinPage />} />
          <Route path="/dashboard/businesses/:id/report" element={<ReportsPage />} />
          <Route path="/dashboard/reports" element={<ReportsHubPage />} />
          <Route path="/dashboard/world" element={<OperationsHubPage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />

          {/* Direct Route Aliases for ease of navigation */}
          <Route path="/create-business" element={<CreateBusiness />} />
          <Route path="/my-businesses" element={<MyBusinesses />} />
          <Route path="/businesses/:id" element={<AIAnalysisPage />} />
          <Route path="/businesses/:id/edit" element={<EditBusiness />} />
          <Route path="/businesses/:id/analysis" element={<AIAnalysisPage />} />
          <Route path="/businesses/:id/digital-twin" element={<DigitalTwinPage />} />
          <Route path="/businesses/:id/report" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
