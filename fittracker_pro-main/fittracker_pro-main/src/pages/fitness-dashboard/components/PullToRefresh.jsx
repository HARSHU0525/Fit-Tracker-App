import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const PullToRefresh = ({ children, onRefresh, threshold = 80 }) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [canRefresh, setCanRefresh] = useState(false);
  const containerRef = useRef(null);
  const startY = useRef(0);
  const currentY = useRef(0);

  const handleTouchStart = (e) => {
    if (window.scrollY === 0) {
      startY.current = e?.touches?.[0]?.clientY;
    }
  };

  const handleTouchMove = (e) => {
    if (window.scrollY === 0 && !isRefreshing) {
      currentY.current = e?.touches?.[0]?.clientY;
      const distance = Math.max(0, currentY?.current - startY?.current);
      
      if (distance > 0) {
        e?.preventDefault();
        setPullDistance(Math.min(distance, threshold * 1.5));
        setCanRefresh(distance >= threshold);
      }
    }
  };

  const handleTouchEnd = async () => {
    if (canRefresh && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } catch (error) {
        console.error('Refresh failed:', error);
      } finally {
        setIsRefreshing(false);
      }
    }
    
    setPullDistance(0);
    setCanRefresh(false);
    startY.current = 0;
    currentY.current = 0;
  };

  useEffect(() => {
    const container = containerRef?.current;
    if (container) {
      container?.addEventListener('touchstart', handleTouchStart, { passive: false });
      container?.addEventListener('touchmove', handleTouchMove, { passive: false });
      container?.addEventListener('touchend', handleTouchEnd, { passive: false });

      return () => {
        container?.removeEventListener('touchstart', handleTouchStart);
        container?.removeEventListener('touchmove', handleTouchMove);
        container?.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [canRefresh, isRefreshing]);

  const refreshOpacity = Math.min(pullDistance / threshold, 1);
  const iconRotation = (pullDistance / threshold) * 180;

  return (
    <div ref={containerRef} className="relative">
      {/* Pull to refresh indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center justify-center z-10"
        style={{
          height: Math.max(0, pullDistance),
          opacity: refreshOpacity
        }}
        animate={{
          y: isRefreshing ? 0 : -20
        }}
      >
        <div className="bg-card rounded-full p-3 shadow-elevated border border-border">
          <motion.div
            animate={{
              rotate: isRefreshing ? 360 : iconRotation
            }}
            transition={{
              duration: isRefreshing ? 1 : 0,
              repeat: isRefreshing ? Infinity : 0,
              ease: "linear"
            }}
          >
            <Icon 
              name={canRefresh ? "RotateCcw" : "ArrowDown"} 
              size={20} 
              className={`transition-colors ${canRefresh ? 'text-primary' : 'text-muted-foreground'}`}
            />
          </motion.div>
        </div>
      </motion.div>
      {/* Content */}
      <motion.div
        animate={{
          y: pullDistance > 0 ? pullDistance : 0
        }}
        transition={{ type: "tween", duration: 0.1 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PullToRefresh;