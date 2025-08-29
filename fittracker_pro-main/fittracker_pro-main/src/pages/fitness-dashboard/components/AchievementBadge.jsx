import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const AchievementBadge = ({ achievement, isVisible, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const achievementTypes = {
    steps: {
      icon: 'Target',
      color: 'bg-primary',
      title: 'Steps Goal Achieved!',
      emoji: '🎯'
    },
    calories: {
      icon: 'Flame',
      color: 'bg-warning',
      title: 'Calories Goal Achieved!',
      emoji: '🔥'
    },
    workout: {
      icon: 'Dumbbell',
      color: 'bg-success',
      title: 'Workout Goal Achieved!',
      emoji: '💪'
    },
    water: {
      icon: 'Droplets',
      color: 'bg-accent',
      title: 'Hydration Goal Achieved!',
      emoji: '💧'
    }
  };

  const config = achievementTypes?.[achievement?.type] || achievementTypes?.steps;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className={`${config?.color} text-white rounded-xl p-4 shadow-modal border border-white/20 min-w-[280px]`}>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">{config?.emoji}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">{config?.title}</h3>
                <p className="text-white/80 text-sm">
                  {achievement?.message || 'Congratulations on reaching your goal!'}
                </p>
              </div>
              <button
                onClick={() => setShow(false)}
                className="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center transition-smooth"
              >
                <Icon name="X" size={14} color="white" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementBadge;