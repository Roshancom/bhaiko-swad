import React from 'react';
import { motion } from 'framer-motion';

export const BrandTicker: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-yellow-400 py-3 transform -rotate-1 origin-left scale-[1.02] border-y-4 border-black relative z-20 my-20">
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(10)].map((_, i) => (
           <span key={i} className="text-black font-['Anton'] text-2xl uppercase mx-8 flex items-center gap-8">
             Authentic Nepali Taste <span className="w-2 h-2 rounded-full bg-black"></span> 
             Street Food Culture <span className="w-2 h-2 rounded-full bg-black"></span>
             Spicy & Savory <span className="w-2 h-2 rounded-full bg-black"></span>
             Bhaiko Swad <span className="w-2 h-2 rounded-full bg-black"></span>
           </span>
        ))}
      </motion.div>
    </div>
  );
};