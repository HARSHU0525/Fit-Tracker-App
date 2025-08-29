import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import { useAuth } from '../../../contexts/AuthContext';

const RegistrationForm = () => {
  const navigate = useNavigate();
  const { signUp, signInWithGoogle, loading } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    fitnessLevel: 'beginner',
    agreeToTerms: false
  });
  
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: '',
    color: 'text-muted-foreground'
  });

  const validatePassword = (password) => {
    let score = 0;
    let feedback = '';
    let color = 'text-muted-foreground';

    if (password?.length === 0) {
      return { score: 0, feedback: '', color: 'text-muted-foreground' };
    }

    if (password?.length >= 8) score += 1;
    if (/[A-Z]/?.test(password)) score += 1;
    if (/[a-z]/?.test(password)) score += 1;
    if (/[0-9]/?.test(password)) score += 1;
    if (/[^A-Za-z0-9]/?.test(password)) score += 1;

    switch (score) {
      case 0:
      case 1:
        feedback = 'Very weak password';
        color = 'text-error';
        break;
      case 2:
        feedback = 'Weak password';
        color = 'text-warning';
        break;
      case 3:
        feedback = 'Fair password';
        color = 'text-accent';
        break;
      case 4:
        feedback = 'Good password';
        color = 'text-secondary';
        break;
      case 5:
        feedback = 'Strong password';
        color = 'text-success';
        break;
      default:
        feedback = '';
        color = 'text-muted-foreground';
    }

    return { score, feedback, color };
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    const inputValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: inputValue
    }));

    // Clear specific error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Update password strength in real-time
    if (name === 'password') {
      setPasswordStrength(validatePassword(value));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Full name validation
    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    // Confirm password validation
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms agreement validation
    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const { data, error } = await signUp(formData?.email, formData?.password, {
      full_name: formData?.fullName,
      fitness_level: formData?.fitnessLevel
    });

    if (error) {
      setErrors({ submit: error?.message || 'Registration failed. Please try again.' });
    } else {
      // Registration successful - user will be redirected to dashboard
      navigate('/fitness-dashboard');
    }
  };

  const handleGoogleSignup = async () => {
    const { error } = await signInWithGoogle();
    
    if (error) {
      setErrors({ submit: error?.message || 'Google sign up failed. Please try again.' });
    }
    // Google OAuth will handle navigation
  };

  const getPasswordStrengthWidth = () => {
    return `${(passwordStrength?.score / 5) * 100}%`;
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength?.score) {
      case 0:
      case 1:
        return 'bg-error';
      case 2:
        return 'bg-warning';
      case 3:
        return 'bg-accent';
      case 4:
        return 'bg-secondary';
      case 5:
        return 'bg-success';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-lg shadow-card border border-border p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2">
            Create Your Account
          </h1>
          <p className="text-muted-foreground">
            Start your fitness journey today
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <Input
            label="Full Name"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData?.fullName}
            onChange={handleInputChange}
            error={errors?.fullName}
            required
            disabled={loading}
          />

          {/* Email */}
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData?.email}
            onChange={handleInputChange}
            error={errors?.email}
            required
            disabled={loading}
          />

          {/* Fitness Level */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Fitness Level
            </label>
            <select
              name="fitnessLevel"
              value={formData?.fitnessLevel}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={loading}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={formData?.password}
              onChange={handleInputChange}
              error={errors?.password}
              required
              disabled={loading}
            />
            
            {/* Password Strength Indicator */}
            {formData?.password && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Password strength</span>
                  <span className={`text-xs font-medium ${passwordStrength?.color}`}>
                    {passwordStrength?.feedback}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                    style={{ width: getPasswordStrengthWidth() }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            error={errors?.confirmPassword}
            required
            disabled={loading}
          />

          {/* Terms Agreement */}
          <div className="space-y-2">
            <Checkbox
              label="I agree to the Terms of Service and Privacy Policy"
              name="agreeToTerms"
              checked={formData?.agreeToTerms}
              onChange={handleInputChange}
              error={errors?.agreeToTerms}
              required
              disabled={loading}
            />
          </div>

          {/* Submit Error */}
          {errors?.submit && (
            <div className="p-3 bg-error/10 border border-error/20 rounded-md">
              <p className="text-sm text-error">{errors?.submit}</p>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            Create Account
          </Button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Google Sign Up */}
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleGoogleSignup}
            disabled={loading}
            iconName="Chrome"
            iconPosition="left"
          >
            Sign up with Google
          </Button>
        </form>

        {/* Terms Links */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            By creating an account, you agree to our{' '}
            <button className="text-primary hover:underline">Terms of Service</button>
            {' '}and{' '}
            <button className="text-primary hover:underline">Privacy Policy</button>
          </p>
        </div>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/user-login')}
              className="text-primary hover:underline font-medium"
              disabled={loading}
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;