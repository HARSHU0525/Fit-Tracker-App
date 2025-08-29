import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UnauthenticatedHeader from '../../components/ui/UnauthenticatedHeader';
import LoginForm from './components/LoginForm';
import SecurityFeatures from './components/SecurityFeatures';
import { useNavigation } from '../../components/ui/NavigationStateManager';

const UserLogin = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useNavigation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/fitness-dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <UnauthenticatedHeader isLoading={isLoading} />
      {/* Main Content */}
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Login Form Section */}
          <div className="flex justify-center mb-12">
            <LoginForm />
          </div>

          {/* Security Features Section */}
          <SecurityFeatures />
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} FitTracker Pro. All rights reserved.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserLogin;