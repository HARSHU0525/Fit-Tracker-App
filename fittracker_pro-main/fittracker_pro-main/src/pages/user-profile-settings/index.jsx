import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNavigation } from '../../components/ui/NavigationStateManager';
import Header from '../../components/ui/Header';
import UnauthenticatedHeader from '../../components/ui/UnauthenticatedHeader';
import AuthenticatedNavigation from '../../components/ui/AuthenticatedNavigation';
import PersonalInfoSection from './components/PersonalInfoSection';
import PhysicalStatsSection from './components/PhysicalStatsSection';
import AppPreferencesSection from './components/AppPreferencesSection';
import SecuritySection from './components/SecuritySection';
import DataManagementSection from './components/DataManagementSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserProfileSettings = () => {
  const navigate = useNavigate();
  const { 
    isAuthenticated, 
    user, 
    handleLogout, 
    handleNavigate, 
    isLoading, 
    setIsLoading 
  } = useNavigation();

  const [userData, setUserData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    profilePhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    height: '170',
    weight: '65',
    age: '33',
    activityLevel: 'moderate',
    fitnessGoal: 'maintain',
    theme: 'system',
    units: 'metric',
    language: 'en',
    notifications: {
      workoutReminders: true,
      hydrationAlerts: true,
      goalAchievements: true,
      weeklyReports: true,
      socialUpdates: false
    },
    privacy: {
      profileVisibility: 'friends',
      shareProgress: false,
      dataAnalytics: true
    }
  });

  // Check authentication on mount
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/user-login');
    }
  }, [isAuthenticated, navigate]);

  const handleUpdateProfile = async (profileData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUserData(prev => ({
        ...prev,
        ...profileData
      }));
      
      // Update localStorage
      const updatedUser = { ...user, ...profileData };
      localStorage.setItem('userData', JSON.stringify(updatedUser));
      
      console.log('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStats = async (statsData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUserData(prev => ({
        ...prev,
        ...statsData
      }));
      
      console.log('Physical stats updated successfully');
    } catch (error) {
      console.error('Error updating stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdatePreferences = async (preferences) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUserData(prev => ({
        ...prev,
        ...preferences
      }));
      
      // Apply theme change immediately
      if (preferences?.theme) {
        document.documentElement?.setAttribute('data-theme', preferences?.theme);
      }
      
      console.log('Preferences updated successfully');
    } catch (error) {
      console.error('Error updating preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (passwordData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Password changed successfully');
      alert('Password updated successfully!');
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Error updating password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportData = async (format, dataTypes) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const exportData = {
        user: userData,
        exportDate: new Date()?.toISOString(),
        format,
        dataTypes,
        workouts: [
          { date: '2025-08-28', exercise: 'Push-ups', sets: 3, reps: 15 },
          { date: '2025-08-27', exercise: 'Squats', sets: 3, reps: 20 }
        ],
        nutrition: [
          { date: '2025-08-28', meal: 'Breakfast', calories: 350 },
          { date: '2025-08-28', meal: 'Lunch', calories: 520 }
        ]
      };
      
      if (format === 'pdf') {
        // Simulate PDF download
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fittracker-data-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        // Simulate CSV download
        const csvContent = "Date,Type,Details\n2025-08-28,Workout,Push-ups 3x15\n2025-08-27,Workout,Squats 3x20";
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fittracker-data-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
      }
      
      console.log(`Data exported as ${format?.toUpperCase()}`);
    } catch (error) {
      console.error('Error exporting data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear all data and logout
      localStorage.clear();
      handleLogout();
      navigate('/user-login');
      
      console.log('Account deleted successfully');
    } catch (error) {
      console.error('Error deleting account:', error);
      alert('Error deleting account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoutClick = () => {
    handleLogout();
    navigate('/user-login');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <UnauthenticatedHeader isLoading={isLoading} />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icon name="Lock" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-4">Please log in to access your profile settings.</p>
            <Button onClick={() => navigate('/user-login')}>
              Go to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={userData} 
        onNavigate={handleNavigate} 
        isAuthenticated={isAuthenticated} 
      />
      {/* Main Content */}
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Profile Settings</h1>
              <p className="text-muted-foreground mt-1">
                Manage your account preferences and personal information
              </p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <Button
                variant="outline"
                onClick={handleLogoutClick}
                iconName="LogOut"
                iconPosition="left"
                size="sm"
              >
                Logout
              </Button>
            </div>
          </div>

          {/* Settings Sections */}
          <div className="space-y-6">
            <PersonalInfoSection
              user={userData}
              onUpdateProfile={handleUpdateProfile}
              isLoading={isLoading}
            />
            
            <PhysicalStatsSection
              user={userData}
              onUpdateStats={handleUpdateStats}
              isLoading={isLoading}
            />
            
            <AppPreferencesSection
              user={userData}
              onUpdatePreferences={handleUpdatePreferences}
              isLoading={isLoading}
            />
            
            <SecuritySection
              onChangePassword={handleChangePassword}
              isLoading={isLoading}
            />
            
            <DataManagementSection
              onExportData={handleExportData}
              onDeleteAccount={handleDeleteAccount}
              isLoading={isLoading}
            />
          </div>

          {/* Footer Info */}
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date()?.toLocaleDateString()} • 
              <span className="ml-1">FitTracker Pro v2.1.0</span>
            </p>
          </div>
        </div>
      </main>
      {/* Mobile Navigation */}
      <AuthenticatedNavigation 
        user={userData} 
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default UserProfileSettings;