import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { getCurrentUser, selectUser, selectIsAuthenticated, selectAuthLoading } from '../store/slices/authSlice';
import { AppDispatch } from '../store/store';

// Import role-based dashboards
import FreelancerDashboard from './dashboards/FreelancerDashboard';
import ClientDashboard from './dashboards/ClientDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);

  useEffect(() => {
    // If we have a token but no user, fetch the current user
    if (!user && localStorage.getItem('access_token')) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, user]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Render the appropriate dashboard based on user role
  switch (user.role) {
    case 'FREELANCER':
      return <FreelancerDashboard />;
    case 'CLIENT':
      return <ClientDashboard />;
    case 'ADMIN':
      return <AdminDashboard />;
    default:
      return (
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-red-600">Invalid User Role</h1>
            <p className="mt-4 text-gray-600">Please contact support for assistance.</p>
          </div>
        </div>
      );
  }
};

export default DashboardPage;
