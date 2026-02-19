import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FLAVORS } from '../constants';

export const EasterEgg: React.FC = () => {
  const [inputBuffer, setInputBuffer] = useState<string>('');
  const [isActive, setIsActive] = useState(false);
  const code = 'BHAIKO';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore modifier keys and special keys to keep buffer clean
      if (e.key.length !== 1 && e.key !== 'Backspace') return;
      
      const key = e.key.toUpperCase();
      
      setInputBuffer((prev) => {
        let updated = prev;
        
        if (key === 'BACKSPACE') {
            updated = updated.slice(0, -1);
        } else {
            updated = updated + key;
        }

        // Check for match
        if (updated.includes(code)) {
          setIsActive(true);
          setTimeout(() => setIsActive(false), 4000); // Duration of animation
          return ''; // Reset buffer
        }
        
        // Keep buffer size reasonable (length of code + some margin)
        if (updated.length > 20) {
          return updated.slice(updated.length - 10);
        }
        return updated;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />
          
          {/* Text Animation */}
          <motion.div
             initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
             animate={{ scale: 1, opacity: 1, rotate: 0 }}
             exit={{ scale: 1.5, opacity: 0, rotate: 10 }}
             transition={{ type: "spring", bounce: 0.5 }}
             className="relative z-20 text-center mix-blend-screen"
          >
             <h1 className="text-6xl md:text-9xl font-['Anton'] text-yellow-400 drop-shadow-[0_0_30px_rgba(250,204,21,0.6)] leading-none">
              BHAIKO<br/>SWAD
             </h1>
             <p className="text-white font-['Oswald'] text-2xl tracking-[0.5em] mt-4 uppercase">Specials Unlocked</p>
          </motion.div>

          {/* Falling Elements */}
          {[...Array(30)].map((_, i) => {
            const randomFlavor = FLAVORS[Math.floor(Math.random() * FLAVORS.length)];
            const randomSize = 60 + Math.random() * 100; // 60px to 160px
            const randomLeft = Math.random() * 100;
            const randomDuration = 1.5 + Math.random() * 2;
            const randomDelay = Math.random() * 0.5;
            const randomRotate = Math.random() * 360;
            
            return (
              <motion.div
                key={i}
                initial={{ y: -200, x: 0, rotate: randomRotate }}
                animate={{ y: '120vh', rotate: randomRotate + 360 }}
                transition={{ 
                  duration: randomDuration, 
                  ease: "linear",
                  delay: randomDelay
                }}
                className="absolute top-0 z-10"
                style={{ 
                    left: `${randomLeft}%`,
                    width: randomSize,
                    height: randomSize
                }}
              >
                 <img 
                   src={randomFlavor.assets.mainBowl} 
                   alt="Noodle Bowl" 
                   className="w-full h-full object-contain drop-shadow-2xl opacity-90"
                 />
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
};