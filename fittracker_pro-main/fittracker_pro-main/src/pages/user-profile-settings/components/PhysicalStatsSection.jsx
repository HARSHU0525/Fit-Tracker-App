import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PhysicalStatsSection = ({ user, onUpdateStats, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    height: user?.height || '170',
    weight: user?.weight || '65',
    age: user?.age || '33',
    activityLevel: user?.activityLevel || 'moderate',
    fitnessGoal: user?.fitnessGoal || 'maintain'
  });
  const [isEditing, setIsEditing] = useState(false);

  const activityLevelOptions = [
    { value: 'sedentary', label: 'Sedentary (Little to no exercise)' },
    { value: 'light', label: 'Light (Light exercise 1-3 days/week)' },
    { value: 'moderate', label: 'Moderate (Moderate exercise 3-5 days/week)' },
    { value: 'active', label: 'Active (Hard exercise 6-7 days/week)' },
    { value: 'very_active', label: 'Very Active (Physical job + exercise)' }
  ];

  const fitnessGoalOptions = [
    { value: 'lose_weight', label: 'Lose Weight' },
    { value: 'maintain', label: 'Maintain Weight' },
    { value: 'gain_weight', label: 'Gain Weight' },
    { value: 'build_muscle', label: 'Build Muscle' },
    { value: 'improve_endurance', label: 'Improve Endurance' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    onUpdateStats(formData);
    setIsEditing(false);
  };

  const calculateBMI = () => {
    const heightInM = parseFloat(formData?.height) / 100;
    const weightInKg = parseFloat(formData?.weight);
    const bmi = weightInKg / (heightInM * heightInM);
    return bmi?.toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-warning' };
    if (bmi < 25) return { category: 'Normal', color: 'text-success' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-warning' };
    return { category: 'Obese', color: 'text-destructive' };
  };

  const bmi = calculateBMI();
  const bmiInfo = getBMICategory(parseFloat(bmi));

  return (
    <div className="bg-card rounded-lg border border-border shadow-card">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-smooth"
      >
        <div className="flex items-center space-x-3">
          <Icon name="Activity" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Physical Stats</h2>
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
            {/* Current Stats Display */}
            {!isEditing && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{formData?.height}</div>
                  <div className="text-sm text-muted-foreground">Height (cm)</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{formData?.weight}</div>
                  <div className="text-sm text-muted-foreground">Weight (kg)</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{formData?.age}</div>
                  <div className="text-sm text-muted-foreground">Age (years)</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className={`text-2xl font-bold ${bmiInfo?.color}`}>{bmi}</div>
                  <div className="text-sm text-muted-foreground">BMI</div>
                  <div className={`text-xs ${bmiInfo?.color}`}>{bmiInfo?.category}</div>
                </div>
              </div>
            )}

            {/* Activity Level & Goal Display */}
            {!isEditing && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Zap" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">Activity Level</span>
                  </div>
                  <div className="text-muted-foreground capitalize">
                    {activityLevelOptions?.find(opt => opt?.value === formData?.activityLevel)?.label}
                  </div>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Target" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">Fitness Goal</span>
                  </div>
                  <div className="text-muted-foreground">
                    {fitnessGoalOptions?.find(opt => opt?.value === formData?.fitnessGoal)?.label}
                  </div>
                </div>
              </div>
            )}

            {!isEditing && (
              <Button
                variant="outline"
                onClick={() => setIsEditing(true)}
                iconName="Edit2"
                iconPosition="left"
              >
                Update Stats
              </Button>
            )}

            {/* Edit Form */}
            {isEditing && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Height (cm)"
                    name="height"
                    type="number"
                    value={formData?.height}
                    onChange={handleInputChange}
                    placeholder="170"
                    min="100"
                    max="250"
                  />
                  <Input
                    label="Weight (kg)"
                    name="weight"
                    type="number"
                    value={formData?.weight}
                    onChange={handleInputChange}
                    placeholder="65"
                    min="30"
                    max="200"
                  />
                  <Input
                    label="Age (years)"
                    name="age"
                    type="number"
                    value={formData?.age}
                    onChange={handleInputChange}
                    placeholder="25"
                    min="13"
                    max="100"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Activity Level"
                    options={activityLevelOptions}
                    value={formData?.activityLevel}
                    onChange={(value) => handleSelectChange('activityLevel', value)}
                    placeholder="Select activity level"
                  />
                  <Select
                    label="Fitness Goal"
                    options={fitnessGoalOptions}
                    value={formData?.fitnessGoal}
                    onChange={(value) => handleSelectChange('fitnessGoal', value)}
                    placeholder="Select fitness goal"
                  />
                </div>

                {/* BMI Preview */}
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">BMI Preview:</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-lg font-bold ${bmiInfo?.color}`}>{bmi}</span>
                      <span className={`text-sm ${bmiInfo?.color}`}>({bmiInfo?.category})</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    variant="default"
                    onClick={handleSave}
                    loading={isLoading}
                    iconName="Save"
                    iconPosition="left"
                    className="sm:w-auto"
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    disabled={isLoading}
                    className="sm:w-auto"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhysicalStatsSection;