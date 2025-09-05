import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { selectUser, selectIsAuthenticated, logout } from '../../store/slices/authSlice';
import { AppDispatch } from '../../store/store';
import toast from 'react-hot-toast';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const getNavigationForRole = () => {
    if (!isAuthenticated || !user) {
      return (
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link to="/tasks" className="text-gray-700 hover:text-blue-600">Find Work</Link>
          <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
          <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Sign Up</Link>
        </nav>
      );
    }

    const commonNavItems = (
      <>
        <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
        <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
      </>
    );

    let roleSpecificItems;
    switch (user.role) {
      case 'FREELANCER':
        roleSpecificItems = (
          <>
            <Link to="/tasks" className="text-gray-700 hover:text-blue-600">Find Work</Link>
            <Link to="/my-proposals" className="text-gray-700 hover:text-blue-600">My Proposals</Link>
          </>
        );
        break;
      case 'CLIENT':
        roleSpecificItems = (
          <>
            <Link to="/tasks/create" className="text-gray-700 hover:text-blue-600">Post Job</Link>
            <Link to="/my-projects" className="text-gray-700 hover:text-blue-600">My Projects</Link>
          </>
        );
        break;
      case 'ADMIN':
        roleSpecificItems = (
          <>
            <Link to="/admin/users" className="text-gray-700 hover:text-blue-600">Manage Users</Link>
            <Link to="/admin/analytics" className="text-gray-700 hover:text-blue-600">Analytics</Link>
          </>
        );
        break;
      default:
        roleSpecificItems = null;
    }

    return (
      <nav className="hidden md:flex items-center space-x-8">
        {roleSpecificItems}
        {commonNavItems}
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">Hi, {user.firstName}!</span>
          <button
            onClick={handleLogout}
            className="text-gray-700 hover:text-red-600"
          >
            Logout
          </button>
        </div>
      </nav>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-bold text-gray-900">
                Freelance Marketplace
              </Link>
              {user && (
                <span className="ml-4 px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                  {user.role}
                </span>
              )}
            </div>
            {getNavigationForRole()}
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; 2024 Freelance Marketplace. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
