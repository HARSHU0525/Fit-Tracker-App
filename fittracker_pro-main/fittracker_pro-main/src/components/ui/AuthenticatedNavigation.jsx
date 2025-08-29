import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const AuthenticatedNavigation = ({ user, onNavigate, notificationCount = 0 }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/fitness-dashboard',
      icon: 'BarChart3',
      badge: null
    },
    {
      label: 'Log Workout',
      path: '/workout-logging',
      icon: 'Plus',
      badge: null
    },
    {
      label: 'Profile',
      path: '/user-profile-settings',
      icon: 'User',
      badge: null
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <>
      {/* Mobile/Tablet Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-100">
        <div className="flex items-center justify-around h-16 px-4">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 transition-smooth ${
                isActive(item?.path)
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="relative">
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className="mb-1"
                />
                {item?.badge && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                    {item?.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium truncate">{item?.label}</span>
            </button>
          ))}
        </div>
      </nav>
      {/* Desktop Header Navigation */}
      <nav className="hidden lg:flex items-center space-x-8">
        {navigationItems?.map((item) => (
          <button
            key={item?.path}
            onClick={() => handleNavigation(item?.path)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
              isActive(item?.path)
                ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <div className="relative">
              <Icon name={item?.icon} size={18} />
              {item?.badge && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                  {item?.badge}
                </span>
              )}
            </div>
            <span>{item?.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default AuthenticatedNavigation;