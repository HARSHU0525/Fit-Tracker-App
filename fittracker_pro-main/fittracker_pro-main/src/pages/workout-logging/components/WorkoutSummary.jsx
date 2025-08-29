import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WorkoutSummary = ({ 
  workoutData, 
  onSave, 
  onEdit, 
  isLoading = false 
}) => {
  const {
    selectedExercise,
    duration,
    intensity,
    calories,
    notes,
    exerciseData
  } = workoutData;

  const exerciseLabels = {
    'running': 'Running',
    'cycling': 'Cycling',
    'swimming': 'Swimming',
    'walking': 'Walking',
    'elliptical': 'Elliptical',
    'bench-press': 'Bench Press',
    'squats': 'Squats',
    'deadlifts': 'Deadlifts',
    'pull-ups': 'Pull-ups',
    'push-ups': 'Push-ups',
    'yoga': 'Yoga',
    'pilates': 'Pilates',
    'stretching': 'Stretching',
    'tai-chi': 'Tai Chi',
    'basketball': 'Basketball',
    'tennis': 'Tennis',
    'soccer': 'Soccer',
    'volleyball': 'Volleyball'
  };

  const intensityLabels = {
    1: 'Very Light',
    2: 'Light',
    3: 'Moderate',
    4: 'Hard',
    5: 'Very Hard'
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getIntensityStars = (intensity) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name="Star"
        size={16}
        className={i < intensity ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  const summaryItems = [
    {
      icon: 'Activity',
      label: 'Exercise',
      value: exerciseLabels?.[selectedExercise] || selectedExercise,
      color: 'text-primary'
    },
    {
      icon: 'Clock',
      label: 'Duration',
      value: formatDuration(duration),
      color: 'text-blue-600'
    },
    {
      icon: 'Zap',
      label: 'Intensity',
      value: intensityLabels?.[intensity],
      extra: (
        <div className="flex space-x-1 mt-1">
          {getIntensityStars(intensity)}
        </div>
      ),
      color: 'text-orange-600'
    },
    {
      icon: 'Flame',
      label: 'Calories',
      value: `${calories} cal`,
      color: 'text-red-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
          <Icon name="CheckCircle" size={32} className="text-success" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Workout Summary</h2>
        <p className="text-muted-foreground">Review your workout details before saving</p>
      </div>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        {summaryItems?.map((item, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center`}>
                <Icon name={item?.icon} size={20} className={item?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-muted-foreground">{item?.label}</p>
                <p className="font-semibold text-foreground truncate">{item?.value}</p>
                {item?.extra && item?.extra}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Exercise-Specific Details */}
      {(exerciseData?.distance || exerciseData?.sets || exerciseData?.avgHeartRate) && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-4">
          <h3 className="font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Target" size={20} className="text-primary" />
            <span>Exercise Details</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exerciseData?.distance && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Distance:</span>
                <span className="font-medium text-foreground">
                  {exerciseData?.distance} {exerciseData?.distanceUnit || 'km'}
                </span>
              </div>
            )}
            
            {exerciseData?.sets && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Sets:</span>
                <span className="font-medium text-foreground">{exerciseData?.sets}</span>
              </div>
            )}
            
            {exerciseData?.reps && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Reps:</span>
                <span className="font-medium text-foreground">{exerciseData?.reps}</span>
              </div>
            )}
            
            {exerciseData?.weight && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Weight:</span>
                <span className="font-medium text-foreground">{exerciseData?.weight} kg</span>
              </div>
            )}
            
            {exerciseData?.avgHeartRate && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Avg Heart Rate:</span>
                <span className="font-medium text-foreground">{exerciseData?.avgHeartRate} bpm</span>
              </div>
            )}
            
            {exerciseData?.maxHeartRate && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Max Heart Rate:</span>
                <span className="font-medium text-foreground">{exerciseData?.maxHeartRate} bpm</span>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Notes */}
      {notes && (
        <div className="bg-card border border-border rounded-lg p-4 space-y-3">
          <h3 className="font-semibold text-foreground flex items-center space-x-2">
            <Icon name="FileText" size={20} className="text-primary" />
            <span>Notes</span>
          </h3>
          <p className="text-muted-foreground leading-relaxed">{notes}</p>
        </div>
      )}
      {/* Estimated Impact */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground flex items-center space-x-2">
          <Icon name="TrendingUp" size={20} className="text-primary" />
          <span>Estimated Impact</span>
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Steps equivalent:</span>
            <span className="font-medium text-foreground">~{Math.round(calories * 20)} steps</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Weekly progress:</span>
            <span className="font-medium text-success">+{Math.round((calories / 2000) * 100)}%</span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button
          variant="outline"
          onClick={onEdit}
          disabled={isLoading}
          iconName="Edit"
          iconPosition="left"
          className="flex-1"
        >
          Edit Workout
        </Button>
        <Button
          variant="default"
          onClick={onSave}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
          className="flex-1"
        >
          Save Workout
        </Button>
      </div>
    </div>
  );
};

export default WorkoutSummary;