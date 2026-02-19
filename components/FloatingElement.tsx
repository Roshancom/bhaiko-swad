import React from 'react';
import { motion } from 'framer-motion';

interface FloatingElementProps {
  src: string;
  className?: string;
  delay?: number;
  duration?: number;
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const FloatingElement: React.FC<FloatingElementProps> = ({ 
  src, 
  className, 
  delay = 0, 
  duration = 3,
  rotation = 0,
  size = 'md' 
}) => {
  
  const sizeClasses = {
    sm: 'w-16 h-16 md:w-20 md:h-20',
    md: 'w-24 h-24 md:w-32 md:h-32',
    lg: 'w-32 h-32 md:w-48 md:h-48'
  };

  return (
    <motion.div
      className={`absolute rounded-full border-4 border-white/20 shadow-2xl overflow-hidden ${sizeClasses[size]} ${className}`}
      initial={{ y: 0, rotate: rotation }}
      animate={{ 
        y: [-10, 10, -10],
        rotate: [rotation - 5, rotation + 5, rotation - 5]
      }}
      transition={{ 
        duration: duration, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay: delay 
      }}
    >
      <img src={src} alt="Decoration" className="w-full h-full object-cover" />
    </motion.div>
  );
};