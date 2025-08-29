import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import AuthenticatedNavigation from './AuthenticatedNavigation';

const Header = ({ user, onNavigate, isAuthenticated = false }) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Activity" size={20} color="white" />
            </div>
            <span className="text-xl font-semibold text-foreground">
              FitTracker Pro
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <AuthenticatedNavigation 
              user={user} 
              onNavigate={onNavigate}
            />
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="p-2 text-muted-foreground hover:text-foreground transition-smooth">
              <Icon name="Bell" size={20} />
            </button>

            {/* User Avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={16} />
              </div>
              <span className="hidden md:block text-sm font-medium text-foreground">
                {user?.name || 'User'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;