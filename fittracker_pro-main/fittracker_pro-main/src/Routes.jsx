import React from 'react';
import { BrowserRouter, Routes as RouterRoutes, Route } from 'react-router-dom';
import ScrollToTop from 'components/ScrollToTop';
import ErrorBoundary from 'components/ErrorBoundary';
import { AuthProvider } from './contexts/AuthContext';
import NotFound from 'pages/NotFound';
import UserLogin from './pages/user-login';
import FitnessDashboard from './pages/fitness-dashboard';
import UserProfileSettings from './pages/user-profile-settings';
import WorkoutLogging from './pages/workout-logging';
import UserRegistration from './pages/user-registration';

const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<FitnessDashboard />} />
            <Route path="/user-login" element={<UserLogin />} />
            <Route path="/fitness-dashboard" element={<FitnessDashboard />} />
            <Route path="/user-profile-settings" element={<UserProfileSettings />} />
            <Route path="/workout-logging" element={<WorkoutLogging />} />
            <Route path="/user-registration" element={<UserRegistration />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;