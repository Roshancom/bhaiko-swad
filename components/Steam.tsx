import React from 'react';
import { motion } from 'framer-motion';

export const Steam: React.FC = () => {
  return (
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-32 h-32 pointer-events-none z-30 opacity-60">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 left-1/2 w-8 h-24 bg-gradient-to-t from-white/0 via-white/20 to-white/0 blur-xl rounded-full"
          style={{ x: (i - 1) * 20 }}
          animate={{
            y: [-20, -100],
            opacity: [0, 0.4, 0],
            scaleX: [1, 1.5],
          }}
          transition={{
            duration: 2 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
};