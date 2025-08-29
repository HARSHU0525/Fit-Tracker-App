import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const WorkoutDetailsForm = ({ 
  selectedExercise, 
  duration, 
  onDurationChange, 
  intensity, 
  onIntensityChange,
  calories,
  onCaloriesChange,
  notes,
  onNotesChange,
  exerciseData,
  onExerciseDataChange
}) => {
  const [hours, setHours] = useState(Math.floor(duration / 60));
  const [minutes, setMinutes] = useState(duration % 60);
  const [manualCalories, setManualCalories] = useState(false);

  const intensityLevels = [
    { value: 1, label: 'Very Light', description: 'Minimal effort' },
    { value: 2, label: 'Light', description: 'Easy pace' },
    { value: 3, label: 'Moderate', description: 'Comfortable effort' },
    { value: 4, label: 'Hard', description: 'Challenging pace' },
    { value: 5, label: 'Very Hard', description: 'Maximum effort' }
  ];

  const exerciseTypes = {
    'running': { hasDistance: true, hasHeartRate: true, hasSetsReps: false },
    'cycling': { hasDistance: true, hasHeartRate: true, hasSetsReps: false },
    'swimming': { hasDistance: true, hasHeartRate: true, hasSetsReps: false },
    'walking': { hasDistance: true, hasHeartRate: true, hasSetsReps: false },
    'elliptical': { hasDistance: false, hasHeartRate: true, hasSetsReps: false },
    'bench-press': { hasDistance: false, hasHeartRate: false, hasSetsReps: true },
    'squats': { hasDistance: false, hasHeartRate: false, hasSetsReps: true },
    'deadlifts': { hasDistance: false, hasHeartRate: false, hasSetsReps: true },
    'pull-ups': { hasDistance: false, hasHeartRate: false, hasSetsReps: true },
    'push-ups': { hasDistance: false, hasHeartRate: false, hasSetsReps: true },
    'yoga': { hasDistance: false, hasHeartRate: false, hasSetsReps: false },
    'pilates': { hasDistance: false, hasHeartRate: false, hasSetsReps: false },
    'stretching': { hasDistance: false, hasHeartRate: false, hasSetsReps: false },
    'tai-chi': { hasDistance: false, hasHeartRate: false, hasSetsReps: false },
    'basketball': { hasDistance: false, hasHeartRate: true, hasSetsReps: false },
    'tennis': { hasDistance: false, hasHeartRate: true, hasSetsReps: false },
    'soccer': { hasDistance: false, hasHeartRate: true, hasSetsReps: false },
    'volleyball': { hasDistance: false, hasHeartRate: true, hasSetsReps: false }
  };

  const currentExerciseType = exerciseTypes?.[selectedExercise] || {};

  // Update duration when hours/minutes change
  useEffect(() => {
    const totalMinutes = hours * 60 + minutes;
    onDurationChange(totalMinutes);
  }, [hours, minutes, onDurationChange]);

  // Auto-calculate calories based on exercise and duration
  useEffect(() => {
    if (!manualCalories && selectedExercise && duration > 0) {
      const baseCaloriesPerMinute = getCaloriesPerMinute(selectedExercise);
      const intensityMultiplier = intensity * 0.2; // 0.2 to 1.0 multiplier
      const calculatedCalories = Math.round(baseCaloriesPerMinute * duration * intensityMultiplier);
      onCaloriesChange(calculatedCalories);
    }
  }, [selectedExercise, duration, intensity, manualCalories, onCaloriesChange]);

  const getCaloriesPerMinute = (exercise) => {
    const calorieMap = {
      'running': 10, 'cycling': 8, 'swimming': 12, 'walking': 4, 'elliptical': 9,
      'bench-press': 6, 'squats': 7, 'deadlifts': 8, 'pull-ups': 7, 'push-ups': 5,
      'yoga': 3, 'pilates': 4, 'stretching': 2, 'tai-chi': 3,
      'basketball': 9, 'tennis': 8, 'soccer': 10, 'volleyball': 6
    };
    return calorieMap?.[exercise] || 5;
  };

  const handleCaloriesChange = (value) => {
    setManualCalories(true);
    onCaloriesChange(parseInt(value) || 0);
  };

  const resetCaloriesCalculation = () => {
    setManualCalories(false);
  };

  return (
    <div className="space-y-6">
      {/* Duration Input */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Duration</h3>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Hours"
            type="number"
            min="0"
            max="23"
            value={hours}
            onChange={(e) => setHours(parseInt(e?.target?.value) || 0)}
            placeholder="0"
          />
          <Input
            label="Minutes"
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => setMinutes(parseInt(e?.target?.value) || 0)}
            placeholder="0"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Total: {Math.floor(duration / 60)}h {duration % 60}m
        </p>
      </div>
      {/* Intensity Level */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Intensity Level</h3>
        <div className="space-y-3">
          {intensityLevels?.map((level) => (
            <button
              key={level?.value}
              onClick={() => onIntensityChange(level?.value)}
              className={`w-full p-3 rounded-lg border text-left transition-all ${
                intensity === level?.value
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{level?.label}</h4>
                  <p className="text-sm text-muted-foreground">{level?.description}</p>
                </div>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5]?.map((star) => (
                    <Icon
                      key={star}
                      name="Star"
                      size={16}
                      className={star <= level?.value ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Calories Burned */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Calories Burned</h3>
          {manualCalories && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetCaloriesCalculation}
              iconName="RotateCcw"
              iconSize={16}
            >
              Auto-calculate
            </Button>
          )}
        </div>
        <Input
          type="number"
          min="0"
          value={calories}
          onChange={(e) => handleCaloriesChange(e?.target?.value)}
          placeholder="0"
          description={manualCalories ? "Manual entry" : "Auto-calculated based on exercise and intensity"}
        />
      </div>
      {/* Exercise-Specific Fields */}
      {currentExerciseType?.hasDistance && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Distance</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Distance"
              type="number"
              step="0.1"
              min="0"
              value={exerciseData?.distance || ''}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, distance: parseFloat(e?.target?.value) || 0 })}
              placeholder="0.0"
            />
            <Input
              label="Unit"
              type="text"
              value={exerciseData?.distanceUnit || 'km'}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, distanceUnit: e?.target?.value })}
              placeholder="km"
            />
          </div>
        </div>
      )}
      {currentExerciseType?.hasSetsReps && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Sets & Reps</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Sets"
              type="number"
              min="1"
              value={exerciseData?.sets || ''}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, sets: parseInt(e?.target?.value) || 0 })}
              placeholder="0"
            />
            <Input
              label="Reps per Set"
              type="number"
              min="1"
              value={exerciseData?.reps || ''}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, reps: parseInt(e?.target?.value) || 0 })}
              placeholder="0"
            />
          </div>
          <Input
            label="Weight (optional)"
            type="number"
            step="0.5"
            min="0"
            value={exerciseData?.weight || ''}
            onChange={(e) => onExerciseDataChange({ ...exerciseData, weight: parseFloat(e?.target?.value) || 0 })}
            placeholder="0.0 kg"
          />
        </div>
      )}
      {currentExerciseType?.hasHeartRate && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Heart Rate (optional)</h3>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Average HR"
              type="number"
              min="40"
              max="220"
              value={exerciseData?.avgHeartRate || ''}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, avgHeartRate: parseInt(e?.target?.value) || 0 })}
              placeholder="bpm"
            />
            <Input
              label="Max HR"
              type="number"
              min="40"
              max="220"
              value={exerciseData?.maxHeartRate || ''}
              onChange={(e) => onExerciseDataChange({ ...exerciseData, maxHeartRate: parseInt(e?.target?.value) || 0 })}
              placeholder="bpm"
            />
          </div>
        </div>
      )}
      {/* Notes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Notes (optional)</h3>
        <textarea
          value={notes}
          onChange={(e) => onNotesChange(e?.target?.value)}
          placeholder="Add any additional details about your workout..."
          rows={4}
          className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
        />
      </div>
    </div>
  );
};

export default WorkoutDetailsForm;