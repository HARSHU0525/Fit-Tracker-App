import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ 
  title, 
  value, 
  goal, 
  unit, 
  icon, 
  color = 'primary', 
  progress = 0, 
  onQuickAdd 
}) => {
  const percentage = goal > 0 ? Math.min((value / goal) * 100, 100) : 0;
  
  const getColorClasses = (colorType) => {
    const colors = {
      primary: {
        bg: 'bg-primary/10',
        text: 'text-primary',
        progress: 'bg-primary'
      },
      success: {
        bg: 'bg-success/10',
        text: 'text-success',
        progress: 'bg-success'
      },
      warning: {
        bg: 'bg-warning/10',
        text: 'text-warning',
        progress: 'bg-warning'
      },
      accent: {
        bg: 'bg-accent/10',
        text: 'text-accent',
        progress: 'bg-accent'
      }
    };
    return colors?.[colorType] || colors?.primary;
  };

  const colorClasses = getColorClasses(color);

  return (
    <div className="bg-card rounded-xl p-6 shadow-card border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg ${colorClasses?.bg} flex items-center justify-center`}>
          <Icon name={icon} size={24} className={colorClasses?.text} />
        </div>
        {onQuickAdd && (
          <button
            onClick={onQuickAdd}
            className="w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-smooth"
          >
            <Icon name="Plus" size={16} className="text-muted-foreground" />
          </button>
        )}
      </div>
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-foreground">{value?.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Goal: {goal?.toLocaleString()} {unit}</span>
            <span className={`font-medium ${colorClasses?.text}`}>
              {percentage?.toFixed(0)}%
            </span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${colorClasses?.progress}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {percentage >= 100 && (
          <div className="flex items-center space-x-2 text-success text-sm font-medium">
            <Icon name="CheckCircle" size={16} />
            <span>Goal achieved!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;