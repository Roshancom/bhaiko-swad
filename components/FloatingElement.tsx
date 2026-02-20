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
      className={`absolute rounded-full border border-white/20 bg-white/5 backdrop-blur-md shadow-2xl overflow-hidden flex items-center justify-center ${sizeClasses[size]} ${className}`}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
        rotate: [0, 5, 0]
      }}
      transition={{
        opacity: { duration: 0.5, delay: delay },
        y: { duration: duration, repeat: Infinity, ease: "easeInOut", delay: delay },
        rotate: { duration: duration * 1.2, repeat: Infinity, ease: "easeInOut", delay: delay }
      }}
    >
      <img
        src={src}
        alt="Menu Item"
        className="w-full h-full object-cover scale-105 pointer-events-none p-0 m-0"
      />
    </motion.div>
  );
};