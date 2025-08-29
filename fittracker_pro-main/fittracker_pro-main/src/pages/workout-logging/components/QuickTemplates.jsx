import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickTemplates = ({ onTemplateSelect, onCreateTemplate, savedTemplates = [] }) => {
  const defaultTemplates = [
    {
      id: 'morning-run',
      name: 'Morning Run',
      icon: 'MapPin',
      exercise: 'running',
      duration: 30,
      intensity: 3,
      exerciseData: { distance: 5, distanceUnit: 'km' },
      description: '5km morning jog'
    },
    {
      id: 'strength-training',
      name: 'Strength Training',
      icon: 'Dumbbell',
      exercise: 'bench-press',
      duration: 45,
      intensity: 4,
      exerciseData: { sets: 3, reps: 10, weight: 60 },
      description: 'Upper body workout'
    },
    {
      id: 'yoga-session',
      name: 'Yoga Session',
      icon: 'Flower2',
      exercise: 'yoga',
      duration: 60,
      intensity: 2,
      exerciseData: {},
      description: 'Relaxing yoga flow'
    },
    {
      id: 'hiit-cardio',
      name: 'HIIT Cardio',
      icon: 'Zap',
      exercise: 'elliptical',
      duration: 20,
      intensity: 5,
      exerciseData: {},
      description: 'High intensity interval training'
    }
  ];

  const recentWorkouts = [
    {
      id: 'recent-1',
      name: 'Yesterday\'s Workout',
      icon: 'Clock',
      exercise: 'cycling',
      duration: 40,
      intensity: 3,
      exerciseData: { distance: 15, distanceUnit: 'km' },
      description: 'Cycling session from yesterday',
      date: 'Dec 28, 2024'
    },
    {
      id: 'recent-2',
      name: 'Last Week\'s Run',
      icon: 'Clock',
      exercise: 'running',
      duration: 35,
      intensity: 4,
      exerciseData: { distance: 6, distanceUnit: 'km' },
      description: 'Good pace run',
      date: 'Dec 22, 2024'
    }
  ];

  const allTemplates = [...defaultTemplates, ...savedTemplates];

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
        size={12}
        className={i < intensity ? 'text-yellow-400 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Quick Templates */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Quick Templates</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateTemplate}
            iconName="Plus"
            iconSize={16}
          >
            Create Template
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {allTemplates?.map((template) => (
            <button
              key={template?.id}
              onClick={() => onTemplateSelect(template)}
              className="p-4 border border-border rounded-lg hover:border-primary/50 transition-all text-left group"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon name={template?.icon} size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {template?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {template?.description}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-muted-foreground">
                      {formatDuration(template?.duration)}
                    </span>
                    <div className="flex space-x-1">
                      {getIntensityStars(template?.intensity)}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Recent Workouts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Workouts</h3>
        <div className="space-y-3">
          {recentWorkouts?.map((workout) => (
            <button
              key={workout?.id}
              onClick={() => onTemplateSelect(workout)}
              className="w-full p-4 border border-border rounded-lg hover:border-primary/50 transition-all text-left group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name={workout?.icon} size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {workout?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {workout?.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{workout?.date}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {formatDuration(workout?.duration)}
                    </span>
                    <div className="flex space-x-1">
                      {getIntensityStars(workout?.intensity)}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Popular This Week */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Popular This Week</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: 'Push-ups', icon: 'ArrowUp', count: '3 sets' },
            { name: '5K Run', icon: 'MapPin', count: '30 min' },
            { name: 'Squats', icon: 'ArrowDown', count: '4 sets' },
            { name: 'Plank', icon: 'Minus', count: '2 min' }
          ]?.map((popular, index) => (
            <button
              key={index}
              onClick={() => onTemplateSelect({
                id: `popular-${index}`,
                name: popular?.name,
                icon: popular?.icon,
                exercise: popular?.name?.toLowerCase()?.replace(/\s+/g, '-'),
                duration: 20,
                intensity: 3,
                exerciseData: {},
                description: `Popular ${popular?.name?.toLowerCase()} workout`
              })}
              className="p-3 border border-border rounded-lg hover:border-primary/50 transition-all text-center group"
            >
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-accent/20 transition-colors">
                <Icon name={popular?.icon} size={16} className="text-accent" />
              </div>
              <h4 className="text-sm font-medium text-foreground">{popular?.name}</h4>
              <p className="text-xs text-muted-foreground">{popular?.count}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickTemplates;