import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const AppPreferencesSection = ({ user, onUpdatePreferences, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [preferences, setPreferences] = useState({
    theme: user?.theme || 'system',
    units: user?.units || 'metric',
    language: user?.language || 'en',
    notifications: {
      workoutReminders: user?.notifications?.workoutReminders ?? true,
      hydrationAlerts: user?.notifications?.hydrationAlerts ?? true,
      goalAchievements: user?.notifications?.goalAchievements ?? true,
      weeklyReports: user?.notifications?.weeklyReports ?? true,
      socialUpdates: user?.notifications?.socialUpdates ?? false
    },
    privacy: {
      profileVisibility: user?.privacy?.profileVisibility || 'friends',
      shareProgress: user?.privacy?.shareProgress ?? false,
      dataAnalytics: user?.privacy?.dataAnalytics ?? true
    }
  });

  const themeOptions = [
    { value: 'light', label: 'Light Mode' },
    { value: 'dark', label: 'Dark Mode' },
    { value: 'system', label: 'System Default' }
  ];

  const unitsOptions = [
    { value: 'metric', label: 'Metric (kg, cm, km)' },
    { value: 'imperial', label: 'Imperial (lbs, ft, miles)' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' }
  ];

  const privacyOptions = [
    { value: 'public', label: 'Public' },
    { value: 'friends', label: 'Friends Only' },
    { value: 'private', label: 'Private' }
  ];

  const handleSelectChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (field, checked) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev?.notifications,
        [field]: checked
      }
    }));
  };

  const handlePrivacyChange = (field, value) => {
    setPreferences(prev => ({
      ...prev,
      privacy: {
        ...prev?.privacy,
        [field]: typeof value === 'boolean' ? value : value
      }
    }));
  };

  const handleSave = () => {
    onUpdatePreferences(preferences);
  };

  // Auto-save for theme changes
  useEffect(() => {
    if (preferences?.theme !== (user?.theme || 'system')) {
      const timer = setTimeout(() => {
        onUpdatePreferences({ theme: preferences?.theme });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [preferences?.theme, user?.theme, onUpdatePreferences]);

  return (
    <div className="bg-card rounded-lg border border-border shadow-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Settings" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">App Preferences</h2>
        </div>
        <Icon 
          name={isExpanded ? "ChevronUp" : "ChevronDown"} 
          size={20} 
          className="text-muted-foreground" 
        />
      </button>
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="space-y-6">
            {/* Theme & Display */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="Palette" size={16} className="text-primary" />
                <span>Display & Theme</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Theme"
                  options={themeOptions}
                  value={preferences?.theme}
                  onChange={(value) => handleSelectChange('theme', value)}
                  description="Choose your preferred color scheme"
                />
                <Select
                  label="Language"
                  options={languageOptions}
                  value={preferences?.language}
                  onChange={(value) => handleSelectChange('language', value)}
                />
              </div>
              <Select
                label="Units of Measurement"
                options={unitsOptions}
                value={preferences?.units}
                onChange={(value) => handleSelectChange('units', value)}
                description="This will convert all your existing data"
              />
            </div>

            {/* Notifications */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="Bell" size={16} className="text-primary" />
                <span>Notifications</span>
              </h3>
              <div className="space-y-3">
                <Checkbox
                  label="Workout Reminders"
                  description="Get notified when it's time for your scheduled workouts"
                  checked={preferences?.notifications?.workoutReminders}
                  onChange={(e) => handleNotificationChange('workoutReminders', e?.target?.checked)}
                />
                <Checkbox
                  label="Hydration Alerts"
                  description="Reminders to drink water throughout the day"
                  checked={preferences?.notifications?.hydrationAlerts}
                  onChange={(e) => handleNotificationChange('hydrationAlerts', e?.target?.checked)}
                />
                <Checkbox
                  label="Goal Achievements"
                  description="Celebrate when you reach your fitness milestones"
                  checked={preferences?.notifications?.goalAchievements}
                  onChange={(e) => handleNotificationChange('goalAchievements', e?.target?.checked)}
                />
                <Checkbox
                  label="Weekly Reports"
                  description="Summary of your weekly progress and insights"
                  checked={preferences?.notifications?.weeklyReports}
                  onChange={(e) => handleNotificationChange('weeklyReports', e?.target?.checked)}
                />
                <Checkbox
                  label="Social Updates"
                  description="Updates from friends and community challenges"
                  checked={preferences?.notifications?.socialUpdates}
                  onChange={(e) => handleNotificationChange('socialUpdates', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-primary" />
                <span>Privacy & Data</span>
              </h3>
              <div className="space-y-4">
                <Select
                  label="Profile Visibility"
                  options={privacyOptions}
                  value={preferences?.privacy?.profileVisibility}
                  onChange={(value) => handlePrivacyChange('profileVisibility', value)}
                  description="Who can see your profile information"
                />
                <Checkbox
                  label="Share Progress with Friends"
                  description="Allow friends to see your workout achievements"
                  checked={preferences?.privacy?.shareProgress}
                  onChange={(e) => handlePrivacyChange('shareProgress', e?.target?.checked)}
                />
                <Checkbox
                  label="Anonymous Data Analytics"
                  description="Help improve the app by sharing anonymous usage data"
                  checked={preferences?.privacy?.dataAnalytics}
                  onChange={(e) => handlePrivacyChange('dataAnalytics', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t border-border">
              <Button
                variant="default"
                onClick={handleSave}
                loading={isLoading}
                iconName="Save"
                iconPosition="left"
                fullWidth
              >
                Save Preferences
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppPreferencesSection;