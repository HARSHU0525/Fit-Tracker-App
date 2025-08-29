import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DataManagementSection = ({ onExportData, onDeleteAccount, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [exportOptions, setExportOptions] = useState({
    workouts: true,
    nutrition: true,
    progress: true,
    goals: true,
    preferences: false
  });
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    showModal: false,
    confirmText: '',
    acknowledged: false
  });

  const handleExportOptionChange = (option, checked) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: checked
    }));
  };

  const handleExportPDF = () => {
    const selectedData = Object.keys(exportOptions)?.filter(key => exportOptions?.[key]);
    onExportData('pdf', selectedData);
  };

  const handleExportCSV = () => {
    const selectedData = Object.keys(exportOptions)?.filter(key => exportOptions?.[key]);
    onExportData('csv', selectedData);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmation?.confirmText === 'DELETE MY ACCOUNT' && deleteConfirmation?.acknowledged) {
      onDeleteAccount();
      setDeleteConfirmation({
        showModal: false,
        confirmText: '',
        acknowledged: false
      });
    }
  };

  const dataStats = [
    { label: 'Workouts Logged', value: '247', icon: 'Dumbbell' },
    { label: 'Meals Tracked', value: '1,523', icon: 'Apple' },
    { label: 'Days Active', value: '156', icon: 'Calendar' },
    { label: 'Goals Achieved', value: '23', icon: 'Target' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Database" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Data Management</h2>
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
            {/* Data Overview */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="BarChart3" size={16} className="text-primary" />
                <span>Your Data Overview</span>
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dataStats?.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Icon name={stat?.icon} size={16} className="text-primary" />
                    </div>
                    <div className="text-xl font-bold text-foreground">{stat?.value}</div>
                    <div className="text-xs text-muted-foreground">{stat?.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Data */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="Download" size={16} className="text-primary" />
                <span>Export Your Data</span>
              </h3>
              
              <p className="text-sm text-muted-foreground">
                Download your fitness data in PDF or CSV format. Select which data categories to include:
              </p>

              <div className="space-y-3">
                <Checkbox
                  label="Workout History"
                  description="All logged exercises, sets, reps, and weights"
                  checked={exportOptions?.workouts}
                  onChange={(e) => handleExportOptionChange('workouts', e?.target?.checked)}
                />
                <Checkbox
                  label="Nutrition Data"
                  description="Meal logs, calorie intake, and nutritional information"
                  checked={exportOptions?.nutrition}
                  onChange={(e) => handleExportOptionChange('nutrition', e?.target?.checked)}
                />
                <Checkbox
                  label="Progress Metrics"
                  description="Weight, measurements, and progress photos"
                  checked={exportOptions?.progress}
                  onChange={(e) => handleExportOptionChange('progress', e?.target?.checked)}
                />
                <Checkbox
                  label="Goals & Achievements"
                  description="Set goals, milestones, and completed challenges"
                  checked={exportOptions?.goals}
                  onChange={(e) => handleExportOptionChange('goals', e?.target?.checked)}
                />
                <Checkbox
                  label="App Preferences"
                  description="Settings, preferences, and configuration data"
                  checked={exportOptions?.preferences}
                  onChange={(e) => handleExportOptionChange('preferences', e?.target?.checked)}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleExportPDF}
                  loading={isLoading}
                  iconName="FileText"
                  iconPosition="left"
                  className="sm:w-auto"
                >
                  Export as PDF
                </Button>
                <Button
                  variant="outline"
                  onClick={handleExportCSV}
                  loading={isLoading}
                  iconName="Table"
                  iconPosition="left"
                  className="sm:w-auto"
                >
                  Export as CSV
                </Button>
              </div>
            </div>

            {/* Account Deletion */}
            <div className="space-y-4 pt-6 border-t border-border">
              <h3 className="text-base font-medium text-destructive flex items-center space-x-2">
                <Icon name="AlertTriangle" size={16} className="text-destructive" />
                <span>Danger Zone</span>
              </h3>
              
              <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Icon name="Trash2" size={20} className="text-destructive mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-destructive">Delete Account</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setDeleteConfirmation({ ...deleteConfirmation, showModal: true })}
                      iconName="Trash2"
                      iconPosition="left"
                      className="mt-3"
                    >
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {deleteConfirmation?.showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-lg border border-border shadow-modal max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                  <Icon name="AlertTriangle" size={24} className="text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Delete Account</h3>
                  <p className="text-sm text-muted-foreground">This action is permanent</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to delete your account? This will permanently remove:
                </p>
                
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• All workout and nutrition data</li>
                  <li>• Progress photos and measurements</li>
                  <li>• Goals and achievements</li>
                  <li>• Account settings and preferences</li>
                </ul>

                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-2">
                    Type "DELETE MY ACCOUNT" to confirm:
                  </p>
                  <input
                    type="text"
                    value={deleteConfirmation?.confirmText}
                    onChange={(e) => setDeleteConfirmation({ ...deleteConfirmation, confirmText: e?.target?.value })}
                    className="w-full p-2 border border-border rounded-md bg-input text-foreground text-sm"
                    placeholder="DELETE MY ACCOUNT"
                  />
                </div>

                <Checkbox
                  label="I understand this action cannot be undone"
                  checked={deleteConfirmation?.acknowledged}
                  onChange={(e) => setDeleteConfirmation({ ...deleteConfirmation, acknowledged: e?.target?.checked })}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  disabled={deleteConfirmation?.confirmText !== 'DELETE MY ACCOUNT' || !deleteConfirmation?.acknowledged}
                  loading={isLoading}
                  iconName="Trash2"
                  iconPosition="left"
                  className="sm:w-auto"
                >
                  Delete Account
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setDeleteConfirmation({ showModal: false, confirmText: '', acknowledged: false })}
                  disabled={isLoading}
                  className="sm:w-auto"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataManagementSection;