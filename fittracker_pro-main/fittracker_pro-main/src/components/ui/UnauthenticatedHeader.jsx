import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const UnauthenticatedHeader = ({ isLoading = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isLoginPage = location?.pathname === '/user-login';
  const isRegistrationPage = location?.pathname === '/user-registration';

  const handleToggleAuth = () => {
    if (isLoginPage) {
      navigate('/user-registration');
    } else {
      navigate('/user-login');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center justify-center flex-1 lg:justify-start">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Activity" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">
                FitTracker Pro
              </span>
            </div>
          </div>

          {/* Auth Toggle - Desktop */}
          <div className="hidden sm:flex items-center space-x-4">
            {(isLoginPage || isRegistrationPage) && (
              <button
                onClick={handleToggleAuth}
                disabled={isLoading}
                className="text-sm text-muted-foreground hover:text-foreground transition-smooth disabled:opacity-50"
              >
                {isLoginPage ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            )}
          </div>

          {/* Auth Toggle - Mobile */}
          <div className="sm:hidden">
            {(isLoginPage || isRegistrationPage) && (
              <button
                onClick={handleToggleAuth}
                disabled={isLoading}
                className="text-sm text-primary font-medium transition-smooth disabled:opacity-50"
              >
                {isLoginPage ? 'Sign up' : 'Sign in'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Auth Toggle Text */}
        <div className="sm:hidden pb-4">
          {(isLoginPage || isRegistrationPage) && (
            <p className="text-center text-sm text-muted-foreground">
              {isLoginPage ? "Don't have an account?" : "Already have an account?"}
            </p>
          )}
        </div>
      </div>
    </header>
  );
};

export default UnauthenticatedHeader;