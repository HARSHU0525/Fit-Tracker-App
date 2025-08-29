import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import UnauthenticatedHeader from '../../components/ui/UnauthenticatedHeader';
import Header from '../../components/ui/Header';
import AuthenticatedNavigation from '../../components/ui/AuthenticatedNavigation';
import { useNavigation } from '../../components/ui/NavigationStateManager';
import ExerciseTypeSelector from './components/ExerciseTypeSelector';
import WorkoutDetailsForm from './components/WorkoutDetailsForm';
import QuickTemplates from './components/QuickTemplates';
import WorkoutSummary from './components/WorkoutSummary';

const WorkoutLogging = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, handleNavigate, isLoading } = useNavigation();
  
  // Form state
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedExercise, setSelectedExercise] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [duration, setDuration] = useState(0);
  const [intensity, setIntensity] = useState(3);
  const [calories, setCalories] = useState(0);
  const [notes, setNotes] = useState('');
  const [exerciseData, setExerciseData] = useState({});
  const [showTemplates, setShowTemplates] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/user-login');
    }
  }, [isAuthenticated, navigate]);

  // Steps configuration
  const steps = [
    { id: 1, title: 'Exercise Type', icon: 'Activity' },
    { id: 2, title: 'Workout Details', icon: 'Settings' },
    { id: 3, title: 'Review & Save', icon: 'CheckCircle' }
  ];

  const handleExerciseSelect = (exerciseType) => {
    setSelectedExercise(exerciseType);
    if (exerciseType) {
      setCurrentStep(2);
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedExercise(template?.exercise);
    setDuration(template?.duration);
    setIntensity(template?.intensity);
    setExerciseData(template?.exerciseData || {});
    setNotes(template?.notes || '');
    setShowTemplates(false);
    setCurrentStep(2);
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveWorkout = async () => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock save to localStorage
    const workoutData = {
      id: Date.now(),
      exercise: selectedExercise,
      duration,
      intensity,
      calories,
      notes,
      exerciseData,
      date: new Date()?.toISOString(),
      userId: user?.id
    };
    
    const existingWorkouts = JSON.parse(localStorage.getItem('workouts') || '[]');
    existingWorkouts?.push(workoutData);
    localStorage.setItem('workouts', JSON.stringify(existingWorkouts));
    
    setIsSaving(false);
    
    // Show success and redirect
    alert('Workout saved successfully!');
    navigate('/fitness-dashboard');
  };

  const isStepValid = (step) => {
    switch (step) {
      case 1:
        return selectedExercise !== '';
      case 2:
        return duration > 0 && intensity > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const workoutData = {
    selectedExercise,
    duration,
    intensity,
    calories,
    notes,
    exerciseData
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <UnauthenticatedHeader isLoading={isLoading} />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icon name="Lock" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Authentication Required</h2>
            <p className="text-muted-foreground">Please log in to access workout logging.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={user} 
        onNavigate={handleNavigate} 
        isAuthenticated={isAuthenticated} 
      />
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            <button 
              onClick={() => navigate('/fitness-dashboard')}
              className="hover:text-foreground transition-colors"
            >
              Dashboard
            </button>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">Log Workout</span>
          </nav>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Log Workout</h1>
              <p className="text-muted-foreground mt-2">
                Track your exercise session with detailed metrics
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowTemplates(!showTemplates)}
              iconName="Zap"
              iconPosition="left"
              className="hidden sm:flex"
            >
              Quick Templates
            </Button>
          </div>

          {/* Mobile Quick Templates Button */}
          <div className="sm:hidden mb-6">
            <Button
              variant="outline"
              onClick={() => setShowTemplates(!showTemplates)}
              iconName="Zap"
              iconPosition="left"
              fullWidth
            >
              Quick Templates
            </Button>
          </div>

          {/* Quick Templates Modal/Section */}
          {showTemplates && (
            <div className="mb-8 bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Quick Templates</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplates(false)}
                  iconName="X"
                  iconSize={16}
                />
              </div>
              <QuickTemplates
                onTemplateSelect={handleTemplateSelect}
                onCreateTemplate={() => alert('Create template feature coming soon!')}
              />
            </div>
          )}

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps?.map((step, index) => (
                <React.Fragment key={step?.id}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      currentStep >= step?.id
                        ? 'bg-primary border-primary text-white' :'border-border text-muted-foreground'
                    }`}>
                      {currentStep > step?.id ? (
                        <Icon name="Check" size={20} />
                      ) : (
                        <Icon name={step?.icon} size={20} />
                      )}
                    </div>
                    <div className="hidden sm:block">
                      <h3 className={`font-medium ${
                        currentStep >= step?.id ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step?.title}
                      </h3>
                    </div>
                  </div>
                  {index < steps?.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      currentStep > step?.id ? 'bg-primary' : 'bg-border'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            {currentStep === 1 && (
              <ExerciseTypeSelector
                selectedType={selectedExercise}
                onTypeSelect={handleExerciseSelect}
                selectedCategory={selectedCategory}
                onCategorySelect={setSelectedCategory}
              />
            )}

            {currentStep === 2 && (
              <WorkoutDetailsForm
                selectedExercise={selectedExercise}
                duration={duration}
                onDurationChange={setDuration}
                intensity={intensity}
                onIntensityChange={setIntensity}
                calories={calories}
                onCaloriesChange={setCalories}
                notes={notes}
                onNotesChange={setNotes}
                exerciseData={exerciseData}
                onExerciseDataChange={setExerciseData}
              />
            )}

            {currentStep === 3 && (
              <WorkoutSummary
                workoutData={workoutData}
                onSave={handleSaveWorkout}
                onEdit={() => setCurrentStep(2)}
                isLoading={isSaving}
              />
            )}
          </div>

          {/* Navigation Buttons */}
          {currentStep < 3 && (
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                iconName="ChevronLeft"
                iconPosition="left"
                className="flex-1"
              >
                Previous
              </Button>
              <Button
                variant="default"
                onClick={handleNextStep}
                disabled={!isStepValid(currentStep)}
                iconName="ChevronRight"
                iconPosition="right"
                className="flex-1"
              >
                {currentStep === 2 ? 'Review' : 'Next'}
              </Button>
            </div>
          )}
        </div>
      </main>
      {/* Mobile Navigation */}
      <AuthenticatedNavigation 
        user={user} 
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default WorkoutLogging;