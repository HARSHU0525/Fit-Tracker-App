import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState(0);

  const maxAttempts = 5;
  const lockoutDuration = 300; // 5 minutes in seconds

  useEffect(() => {
    let interval;
    if (isLocked && lockoutTime > 0) {
      interval = setInterval(() => {
        setLockoutTime(prev => {
          if (prev <= 1) {
            setIsLocked(false);
            setFailedAttempts(0);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isLocked, lockoutTime]);

  const handleFailedAttempt = () => {
    const newAttempts = failedAttempts + 1;
    setFailedAttempts(newAttempts);
    
    if (newAttempts >= maxAttempts) {
      setIsLocked(true);
      setLockoutTime(lockoutDuration);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Secure Authentication',
      description: 'Your login credentials are protected with industry-standard encryption'
    },
    {
      icon: 'Lock',
      title: 'Account Protection',
      description: 'Multiple security layers protect your fitness data and personal information'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'Your workout data and health metrics remain completely private'
    }
  ];

  if (isLocked) {
    return (
      <div className="w-full max-w-md mx-auto mt-6">
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 text-center">
          <Icon name="AlertTriangle" size={48} className="mx-auto mb-4 text-destructive" />
          <h3 className="text-lg font-semibold text-destructive mb-2">
            Account Temporarily Locked
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Too many failed login attempts. Please try again in:
          </p>
          <div className="text-2xl font-mono font-bold text-destructive">
            {formatTime(lockoutTime)}
          </div>
        </div>
      </div>
    );
  }

  if (failedAttempts > 0) {
    return (
      <div className="w-full max-w-md mx-auto mt-6">
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="AlertCircle" size={20} className="text-warning" />
            <div>
              <p className="text-sm font-medium text-warning">
                Security Alert
              </p>
              <p className="text-xs text-muted-foreground">
                {failedAttempts} of {maxAttempts} attempts used. 
                Account will be locked after {maxAttempts - failedAttempts} more failed attempts.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <div className="text-center mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Your Security Matters
        </h2>
        <p className="text-muted-foreground">
          FitTracker Pro uses advanced security measures to protect your data
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="bg-card rounded-lg shadow-card p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name={feature?.icon} size={24} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {feature?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Shield" size={16} className="text-success" />
          <span>SSL Encrypted</span>
          <span>•</span>
          <Icon name="Lock" size={16} className="text-success" />
          <span>GDPR Compliant</span>
          <span>•</span>
          <Icon name="Eye" size={16} className="text-success" />
          <span>Privacy Protected</span>
        </div>
      </div>
    </div>
  );
};

export { SecurityFeatures };
export default SecurityFeatures;