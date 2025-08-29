import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SecuritySection = ({ onChangePassword, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const loginHistory = [
    {
      id: 1,
      device: 'iPhone 14 Pro',
      location: 'New York, NY',
      timestamp: '2025-08-29 06:30:00',
      current: true
    },
    {
      id: 2,
      device: 'MacBook Pro',
      location: 'New York, NY',
      timestamp: '2025-08-28 14:22:00',
      current: false
    },
    {
      id: 3,
      device: 'Chrome Browser',
      location: 'New York, NY',
      timestamp: '2025-08-27 09:15:00',
      current: false
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev?.[field]
    }));
  };

  const validatePassword = (password) => {
    const minLength = password?.length >= 8;
    const hasUpper = /[A-Z]/?.test(password);
    const hasLower = /[a-z]/?.test(password);
    const hasNumber = /\d/?.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/?.test(password);
    
    return {
      minLength,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
      isValid: minLength && hasUpper && hasLower && hasNumber && hasSpecial
    };
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const newErrors = {};

    // Validate current password
    if (!passwordForm?.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    } else if (passwordForm?.currentPassword !== 'FitTracker2024!') {
      newErrors.currentPassword = 'Current password is incorrect';
    }

    // Validate new password
    const passwordValidation = validatePassword(passwordForm?.newPassword);
    if (!passwordForm?.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (!passwordValidation?.isValid) {
      newErrors.newPassword = 'Password must meet all requirements';
    }

    // Validate confirm password
    if (!passwordForm?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (passwordForm?.newPassword !== passwordForm?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    onChangePassword(passwordForm);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const passwordValidation = validatePassword(passwordForm?.newPassword);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleDateString() + ' at ' + date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Lock" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Security & Privacy</h2>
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
            {/* Change Password */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="Key" size={16} className="text-primary" />
                <span>Change Password</span>
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Input
                    label="Current Password"
                    name="currentPassword"
                    type={showPasswords?.current ? "text" : "password"}
                    value={passwordForm?.currentPassword}
                    onChange={handleInputChange}
                    error={errors?.currentPassword}
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('current')}
                    className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
                  >
                    <Icon name={showPasswords?.current ? "EyeOff" : "Eye"} size={16} />
                  </button>
                </div>

                <div className="relative">
                  <Input
                    label="New Password"
                    name="newPassword"
                    type={showPasswords?.new ? "text" : "password"}
                    value={passwordForm?.newPassword}
                    onChange={handleInputChange}
                    error={errors?.newPassword}
                    placeholder="Enter new password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('new')}
                    className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
                  >
                    <Icon name={showPasswords?.new ? "EyeOff" : "Eye"} size={16} />
                  </button>
                </div>

                {/* Password Requirements */}
                {passwordForm?.newPassword && (
                  <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                    <p className="text-sm font-medium text-foreground">Password Requirements:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                      <div className={`flex items-center space-x-1 ${passwordValidation?.minLength ? 'text-success' : 'text-muted-foreground'}`}>
                        <Icon name={passwordValidation?.minLength ? "Check" : "X"} size={12} />
                        <span>At least 8 characters</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${passwordValidation?.hasUpper ? 'text-success' : 'text-muted-foreground'}`}>
                        <Icon name={passwordValidation?.hasUpper ? "Check" : "X"} size={12} />
                        <span>Uppercase letter</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${passwordValidation?.hasLower ? 'text-success' : 'text-muted-foreground'}`}>
                        <Icon name={passwordValidation?.hasLower ? "Check" : "X"} size={12} />
                        <span>Lowercase letter</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${passwordValidation?.hasNumber ? 'text-success' : 'text-muted-foreground'}`}>
                        <Icon name={passwordValidation?.hasNumber ? "Check" : "X"} size={12} />
                        <span>Number</span>
                      </div>
                      <div className={`flex items-center space-x-1 ${passwordValidation?.hasSpecial ? 'text-success' : 'text-muted-foreground'}`}>
                        <Icon name={passwordValidation?.hasSpecial ? "Check" : "X"} size={12} />
                        <span>Special character</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative">
                  <Input
                    label="Confirm New Password"
                    name="confirmPassword"
                    type={showPasswords?.confirm ? "text" : "password"}
                    value={passwordForm?.confirmPassword}
                    onChange={handleInputChange}
                    error={errors?.confirmPassword}
                    placeholder="Confirm new password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirm')}
                    className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
                  >
                    <Icon name={showPasswords?.confirm ? "EyeOff" : "Eye"} size={16} />
                  </button>
                </div>

                <Button
                  type="submit"
                  variant="default"
                  loading={isLoading}
                  iconName="Save"
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  Update Password
                </Button>
              </form>
            </div>

            {/* Login History */}
            <div className="space-y-4">
              <h3 className="text-base font-medium text-foreground flex items-center space-x-2">
                <Icon name="History" size={16} className="text-primary" />
                <span>Recent Login Activity</span>
              </h3>
              
              <div className="space-y-3">
                {loginHistory?.map((login) => (
                  <div key={login?.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon 
                          name={login?.device?.includes('iPhone') ? "Smartphone" : login?.device?.includes('MacBook') ? "Laptop" : "Monitor"} 
                          size={16} 
                          className="text-primary" 
                        />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-foreground">{login?.device}</span>
                          {login?.current && (
                            <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">Current</span>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {login?.location} • {formatTimestamp(login?.timestamp)}
                        </div>
                      </div>
                    </div>
                    {!login?.current && (
                      <Button variant="ghost" size="sm" iconName="LogOut">
                        Revoke
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecuritySection;