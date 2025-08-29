import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickActionModal = ({ isOpen, onClose, type, onSubmit }) => {
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');

  const modalConfig = {
    workout: {
      title: 'Log Workout',
      icon: 'Dumbbell',
      placeholder: 'Duration in minutes',
      unit: 'minutes',
      color: 'text-primary'
    },
    water: {
      title: 'Add Water Intake',
      icon: 'Droplets',
      placeholder: 'Amount in ml',
      unit: 'ml',
      color: 'text-accent'
    },
    meal: {
      title: 'Log Meal',
      icon: 'Utensils',
      placeholder: 'Calories',
      unit: 'calories',
      color: 'text-warning'
    }
  };

  const config = modalConfig?.[type] || modalConfig?.workout;

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (value && parseFloat(value) > 0) {
      onSubmit({
        type,
        value: parseFloat(value),
        notes,
        timestamp: new Date()
      });
      setValue('');
      setNotes('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl w-full max-w-md shadow-modal border border-border">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center`}>
              <Icon name={config?.icon} size={20} className={config?.color} />
            </div>
            <h2 className="text-lg font-semibold text-foreground">{config?.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-smooth"
          >
            <Icon name="X" size={16} className="text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label={`${config?.title?.split(' ')?.[1]} (${config?.unit})`}
            type="number"
            placeholder={config?.placeholder}
            value={value}
            onChange={(e) => setValue(e?.target?.value)}
            required
            min="0"
            step="0.1"
          />

          <Input
            label="Notes (optional)"
            type="text"
            placeholder="Add any notes..."
            value={notes}
            onChange={(e) => setNotes(e?.target?.value)}
          />

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
              disabled={!value || parseFloat(value) <= 0}
            >
              Log {config?.title?.split(' ')?.[1]}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuickActionModal;