import React from 'react';
import { Helmet } from 'react-helmet';
import UnauthenticatedHeader from '../../components/ui/UnauthenticatedHeader';
import RegistrationForm from './components/RegistrationForm';
import { useNavigation } from '../../components/ui/NavigationStateManager';

const UserRegistration = () => {
  const { isLoading } = useNavigation();

  return (
    <>
      <Helmet>
        <title>Sign Up - FitTracker Pro</title>
        <meta name="description" content="Create your FitTracker Pro account and start your fitness journey today. Track workouts, monitor progress, and achieve your health goals." />
        <meta name="keywords" content="fitness tracker, sign up, create account, health monitoring, workout tracking" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <UnauthenticatedHeader isLoading={isLoading} />

        {/* Main Content */}
        <main className="pt-16 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
              <div className="w-full max-w-md">
                <RegistrationForm />
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-bold">F</span>
                </div>
                <span className="text-lg font-semibold text-foreground">
                  FitTracker Pro
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Your comprehensive fitness companion for tracking workouts, monitoring progress, and achieving your health goals.
              </p>
              
              <div className="flex items-center justify-center space-x-6 text-sm">
                <button className="text-muted-foreground hover:text-foreground transition-smooth">
                  About
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-smooth">
                  Privacy
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-smooth">
                  Terms
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-smooth">
                  Support
                </button>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  © {new Date()?.getFullYear()} FitTracker Pro. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default UserRegistration;