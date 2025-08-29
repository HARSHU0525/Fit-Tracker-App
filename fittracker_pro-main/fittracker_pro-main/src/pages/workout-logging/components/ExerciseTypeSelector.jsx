import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const ExerciseTypeSelector = ({ selectedType, onTypeSelect, selectedCategory, onCategorySelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const exerciseCategories = [
    {
      id: 'cardio',
      name: 'Cardio',
      icon: 'Heart',
      color: 'bg-red-100 text-red-600',
      exercises: [
        { value: 'running', label: 'Running', caloriesPerMinute: 10 },
        { value: 'cycling', label: 'Cycling', caloriesPerMinute: 8 },
        { value: 'swimming', label: 'Swimming', caloriesPerMinute: 12 },
        { value: 'walking', label: 'Walking', caloriesPerMinute: 4 },
        { value: 'elliptical', label: 'Elliptical', caloriesPerMinute: 9 }
      ]
    },
    {
      id: 'strength',
      name: 'Strength',
      icon: 'Dumbbell',
      color: 'bg-blue-100 text-blue-600',
      exercises: [
        { value: 'bench-press', label: 'Bench Press', caloriesPerMinute: 6 },
        { value: 'squats', label: 'Squats', caloriesPerMinute: 7 },
        { value: 'deadlifts', label: 'Deadlifts', caloriesPerMinute: 8 },
        { value: 'pull-ups', label: 'Pull-ups', caloriesPerMinute: 7 },
        { value: 'push-ups', label: 'Push-ups', caloriesPerMinute: 5 }
      ]
    },
    {
      id: 'flexibility',
      name: 'Flexibility',
      icon: 'Flower2',
      color: 'bg-green-100 text-green-600',
      exercises: [
        { value: 'yoga', label: 'Yoga', caloriesPerMinute: 3 },
        { value: 'pilates', label: 'Pilates', caloriesPerMinute: 4 },
        { value: 'stretching', label: 'Stretching', caloriesPerMinute: 2 },
        { value: 'tai-chi', label: 'Tai Chi', caloriesPerMinute: 3 }
      ]
    },
    {
      id: 'sports',
      name: 'Sports',
      icon: 'Trophy',
      color: 'bg-orange-100 text-orange-600',
      exercises: [
        { value: 'basketball', label: 'Basketball', caloriesPerMinute: 9 },
        { value: 'tennis', label: 'Tennis', caloriesPerMinute: 8 },
        { value: 'soccer', label: 'Soccer', caloriesPerMinute: 10 },
        { value: 'volleyball', label: 'Volleyball', caloriesPerMinute: 6 }
      ]
    }
  ];

  const getAllExercises = () => {
    return exerciseCategories?.flatMap(category => 
      category?.exercises?.map(exercise => ({
        ...exercise,
        category: category?.name
      }))
    );
  };

  const exerciseOptions = getAllExercises()?.map(exercise => ({
    value: exercise?.value,
    label: `${exercise?.label} (${exercise?.category})`,
    description: `~${exercise?.caloriesPerMinute} cal/min`
  }));

  const filteredCategories = exerciseCategories?.filter(category =>
    category?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    category?.exercises?.some(exercise => 
      exercise?.label?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Icon 
          name="Search" 
          size={20} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder="Search exercises..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>
      {/* Quick Exercise Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Quick Select</h3>
        <Select
          label="Choose Exercise"
          placeholder="Select an exercise..."
          options={exerciseOptions}
          value={selectedType}
          onChange={onTypeSelect}
          searchable
          className="w-full"
        />
      </div>
      {/* Category Tiles */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Browse by Category</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategorySelect(category?.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedCategory === category?.id
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg ${category?.color} flex items-center justify-center mx-auto mb-2`}>
                <Icon name={category?.icon} size={24} />
              </div>
              <h4 className="font-medium text-foreground text-sm">{category?.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">
                {category?.exercises?.length} exercises
              </p>
            </button>
          ))}
        </div>
      </div>
      {/* Category Exercises */}
      {selectedCategory && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            {exerciseCategories?.find(cat => cat?.id === selectedCategory)?.name} Exercises
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {exerciseCategories?.find(cat => cat?.id === selectedCategory)
              ?.exercises?.map((exercise) => (
                <button
                  key={exercise?.value}
                  onClick={() => onTypeSelect(exercise?.value)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedType === exercise?.value
                      ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
                  }`}
                >
                  <h4 className="font-medium text-foreground">{exercise?.label}</h4>
                  <p className="text-sm text-muted-foreground">
                    ~{exercise?.caloriesPerMinute} calories/minute
                  </p>
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExerciseTypeSelector;