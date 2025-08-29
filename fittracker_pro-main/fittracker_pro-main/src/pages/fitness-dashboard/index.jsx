import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import AuthenticatedNavigation from '../../components/ui/AuthenticatedNavigation';
import { useAuth } from '../../contexts/AuthContext';
import MetricCard from './components/MetricCard';
import CircularProgress from './components/CircularProgress';
import QuickActionModal from './components/QuickActionModal';
import WeeklyChart from './components/WeeklyChart';
import AchievementBadge from './components/AchievementBadge';
import PullToRefresh from './components/PullToRefresh';
import FitnessService from '../../services/fitnessService';

const FitnessDashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  
  // Modal states
  const [activeModal, setActiveModal] = useState(null);
  const [isChartExpanded, setIsChartExpanded] = useState(false);
  const [achievement, setAchievement] = useState(null);
  const [showAchievement, setShowAchievement] = useState(false);

  // Data states
  const [fitnessData, setFitnessData] = useState({
    steps: { current: 0, goal: 10000 },
    calories: { current: 0, goal: 2000 },
    workout: { current: 0, goal: 60 },
    water: { current: 0, goal: 2500 }
  });
  const [weeklyStepsData, setWeeklyStepsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Add function declarations before they are used
  const handleFitnessDataUpdate = (payload) => {
    if (payload?.new) {
      // Update fitness data when real-time changes occur
      loadDashboardData();
      loadWeeklyData();
    }
  };

  const handleWorkoutUpdate = (payload) => {
    if (payload?.new) {
      // Update when workout data changes
      loadDashboardData();
    }
  };

  // Check authentication
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/user-login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Load dashboard data
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      loadDashboardData();
      loadWeeklyData();
      
      // Set up real-time subscriptions
      const unsubscribeFitness = FitnessService?.subscribeToFitnessData(user?.id, handleFitnessDataUpdate);
      const unsubscribeWorkouts = FitnessService?.subscribeToWorkouts(user?.id, handleWorkoutUpdate);

      return () => {
        unsubscribeFitness?.();
        unsubscribeWorkouts?.();
      };
    }
  }, [isAuthenticated, user?.id]);

  // Check for achievements when data changes
  useEffect(() => {
    checkForAchievements();
  }, [fitnessData]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const { data, error: dashboardError } = await FitnessService?.getDashboardSummary();
      
      if (dashboardError) throw dashboardError;
      
      if (data) {
        setFitnessData(data);
      }
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(err?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const loadWeeklyData = async () => {
    try {
      const startOfWeek = new Date();
      startOfWeek?.setDate(startOfWeek?.getDate() - startOfWeek?.getDay());
      const startDate = startOfWeek?.toISOString()?.split('T')?.[0];

      const { data, error: weeklyError } = await FitnessService?.getWeeklyStepsData(startDate);
      
      if (weeklyError) throw weeklyError;
      
      if (data) {
        setWeeklyStepsData(data);
      }
    } catch (err) {
      console.error('Error loading weekly data:', err);
    }
  };

  const checkForAchievements = () => {
    // Simple achievement checking logic
    Object.entries(fitnessData)?.forEach(([key, data]) => {
      if (data?.current >= data?.goal && !achievement) {
        const achievementData = {
          type: key,
          message: `You have reached your daily ${key} goal!`
        };
        setAchievement(achievementData);
        setShowAchievement(true);
      }
    });
  };

  const handleQuickAdd = (type) => {
    setActiveModal(type);
  };

  const handleModalSubmit = async (data) => {
    try {
      const today = new Date()?.toISOString()?.split('T')?.[0];
      const currentData = fitnessData;
      let updates = {};

      switch (data?.type) {
        case 'workout':
          updates.workout_duration_minutes = (currentData?.workout?.current || 0) + data?.value;
          updates.calories_burned = (currentData?.calories?.current || 0) + Math.round(data?.value * 8);
          break;
        case 'water':
          updates.water_intake_ml = (currentData?.water?.current || 0) + data?.value;
          break;
        case 'meal':
          updates.calories_consumed = (currentData?.calories?.current || 0) + data?.value;
          break;
        case 'steps':
          updates.steps = (currentData?.steps?.current || 0) + data?.value;
          break;
        default:
          break;
      }

      if (Object.keys(updates)?.length > 0) {
        const { error: updateError } = await FitnessService?.updateDailyFitnessData(today, updates);
        
        if (updateError) throw updateError;
        
        // Refresh dashboard data
        await loadDashboardData();
      }
    } catch (err) {
      console.error('Error updating fitness data:', err);
      setError(err?.message || 'Failed to update data');
    }
    
    setActiveModal(null);
  };

  const handleRefresh = async () => {
    await loadDashboardData();
    await loadWeeklyData();
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  if (authLoading || (!isAuthenticated && !authLoading)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">{error}</p>
          <Button onClick={() => window.location?.reload()}>Retry</Button>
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
      <PullToRefresh onRefresh={handleRefresh}>
        <main className="pt-16 pb-20 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Welcome back, {user?.name || 'User'}!
              </h1>
              <p className="text-muted-foreground">
                Here is your fitness progress for today, {new Date()?.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            {/* Daily Steps - Featured Metric */}
            <div className="mb-8">
              <div className="bg-card rounded-xl p-6 shadow-card border border-border">
                <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
                  <div className="text-center lg:text-left">
                    <h2 className="text-lg font-semibold text-foreground mb-2">Daily Steps</h2>
                    <p className="text-muted-foreground text-sm">
                      Keep moving to reach your goal!
                    </p>
                  </div>
                  <CircularProgress
                    value={fitnessData?.steps?.current || 0}
                    max={fitnessData?.steps?.goal || 10000}
                    size={140}
                    color="primary"
                    unit="steps"
                    label={`${(fitnessData?.steps?.current || 0)?.toLocaleString()} / ${(fitnessData?.steps?.goal || 10000)?.toLocaleString()}`}
                  />
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              <MetricCard
                title="Calories Burned"
                value={fitnessData?.calories?.current || 0}
                goal={fitnessData?.calories?.goal || 2000}
                unit="cal"
                icon="Flame"
                color="warning"
                onQuickAdd={() => handleQuickAdd('meal')}
                loading={loading}
              />
              
              <MetricCard
                title="Workout Duration"
                value={fitnessData?.workout?.current || 0}
                goal={fitnessData?.workout?.goal || 60}
                unit="min"
                icon="Dumbbell"
                color="success"
                onQuickAdd={() => handleQuickAdd('workout')}
                loading={loading}
              />
              
              <MetricCard
                title="Water Intake"
                value={fitnessData?.water?.current || 0}
                goal={fitnessData?.water?.goal || 2500}
                unit="ml"
                icon="Droplets"
                color="accent"
                onQuickAdd={() => handleQuickAdd('water')}
                loading={loading}
              />
            </div>

            {/* Weekly Chart */}
            <div className="mb-8">
              <WeeklyChart
                data={weeklyStepsData}
                title="Weekly Steps Trend"
                color="primary"
                isExpanded={isChartExpanded}
                onToggleExpand={() => setIsChartExpanded(!isChartExpanded)}
                loading={loading}
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-xl p-6 shadow-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  onClick={() => navigate('/workout-logging')}
                  iconName="Plus"
                  iconPosition="left"
                  fullWidth
                >
                  Log Workout
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => handleQuickAdd('water')}
                  iconName="Droplets"
                  iconPosition="left"
                  fullWidth
                >
                  Add Water
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/user-profile-settings')}
                  iconName="Settings"
                  iconPosition="left"
                  fullWidth
                >
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </main>
      </PullToRefresh>
      
      {/* Mobile Navigation */}
      <AuthenticatedNavigation 
        user={user} 
        onNavigate={handleNavigate}
      />
      
      {/* Modals */}
      <QuickActionModal
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        type={activeModal}
        onSubmit={handleModalSubmit}
      />
      
      {/* Achievement Badge */}
      <AchievementBadge
        achievement={achievement}
        isVisible={showAchievement}
        onClose={() => {
          setShowAchievement(false);
          setAchievement(null);
        }}
      />
    </div>
  );
};

export default FitnessDashboard;