import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Flavor } from '../types';
import { FloatingElement } from './FloatingElement';
import { Steam } from './Steam';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { MASCOT_IMAGE } from '../constants';

interface HeroProps {
  flavor: Flavor;
  direction: number;
  onNext: () => void;
  onPrev: () => void;
  mousePos: { x: number; y: number };
  onAddToCart: (item: any) => void;
}

const SWAP_SOUND = 'https://assets.mixkit.co/sfx/preview/mixkit-light-whoosh-alert-2607.mp3';

const bowlVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    rotate: direction > 0 ? 45 : -45,
    scale: 0.8
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      rotate: { type: "spring", stiffness: 200, damping: 30 },
      opacity: { duration: 0.2 },
      scale: { duration: 0.4 }
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    rotate: direction < 0 ? 45 : -45,
    scale: 0.6,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      rotate: { type: "spring", stiffness: 200, damping: 30 },
      opacity: { duration: 0.2 }
    }
  })
};

const textVariants: Variants = {
  enter: { opacity: 0, y: 50 },
  center: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: 0.2 } },
  exit: { opacity: 0, y: -50, transition: { duration: 0.4, ease: "easeIn" } }
};

export const Hero: React.FC<HeroProps> = ({ flavor, direction, onNext, onPrev, mousePos, onAddToCart }) => {
  const px = (mousePos.x / window.innerWidth - 0.5) * 20;
  const py = (mousePos.y / window.innerHeight - 0.5) * 20;

  const playSwapSound = () => {
    const audio = new Audio(SWAP_SOUND);
    audio.volume = 0.4;
    audio.play().catch(e => console.warn("Audio playback prevented:", e));
  };

  const handleNext = () => {
    playSwapSound();
    onNext();
  };

  const handlePrev = () => {
    playSwapSound();
    onPrev();
  };

  const handleAdd = () => {
    onAddToCart({
      id: flavor.id,
      name: flavor.name,
      price: parseFloat(flavor.price.replace('$', '')),
      image: flavor.assets.mainBowl
    });
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center z-10 px-4 overflow-hidden">
      
      {/* --- Background Text (Parallax) --- */}
      {/* Layer 1: The big text flanking the bowl. Z-10. High opacity for visibility. */}
      {/* Mobile: Vertical layout. Desktop: Horizontal layout with specific gap to clear the bowl. */}
      <motion.div 
        animate={{ x: px * -0.5, y: py * -0.5 }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full pointer-events-none flex flex-col md:flex-row items-center justify-center gap-[320px] md:gap-[550px] lg:gap-[650px]"
      >
        <div className="relative">
            <div className="text-[20vw] md:text-[15vw] leading-[0.75] font-['Anton'] text-white/20 whitespace-nowrap tracking-tighter select-none">
            BHAIKO
            </div>
            {/* Mascot Element */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 md:-top-20 -right-4 md:right-10 w-24 h-24 md:w-40 md:h-40 pointer-events-none opacity-80"
            >
              <img src={MASCOT_IMAGE} alt="Mascot" className="w-full h-full object-contain drop-shadow-2xl" />
            </motion.div>
        </div>
        <div 
          className="text-[20vw] md:text-[15vw] leading-[0.75] font-['Anton'] text-transparent stroke-text whitespace-nowrap tracking-tighter select-none"
          style={{ WebkitTextStroke: "2px rgba(255,255,255,0.3)" }}
        >
          SWAD
        </div>
      </motion.div>

      {/* --- Main Product Stage --- */}
      {/* Layer 2: The Bowl. Z-30 to sit ABOVE the text. */}
      <div className="relative w-full max-w-6xl h-[55vh] flex items-center justify-center perspective-1000 z-30">
        <motion.div 
          className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center"
          animate={{ rotateX: py * 0.5, rotateY: px * 0.5 }}
        >
           <div className="absolute w-[120%] h-[120%] bg-black/40 blur-[60px] rounded-full z-0 transform translate-y-20"></div>

           <AnimatePresence custom={direction} mode="popLayout">
             <motion.div
               key={flavor.id}
               custom={direction}
               variants={bowlVariants}
               initial="enter"
               animate="center"
               exit="exit"
               className="absolute inset-0 z-20 origin-center"
             >
                <div className="relative w-full h-full rounded-full shadow-2xl overflow-hidden border-[6px] border-white/5 bg-[#121212]">
                  <img src={flavor.assets.mainBowl} alt={flavor.name} className="w-full h-full object-cover scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent pointer-events-none"></div>
                </div>
                <Steam />
             </motion.div>
           </AnimatePresence>
        </motion.div>

        {/* --- Foreground Floating Ingredients --- */}
        <div className="absolute inset-0 pointer-events-none z-30" style={{ transform: `translate(${-px}px, ${-py}px)` }}>
            <AnimatePresence mode="wait">
              <motion.div key={`tl-${flavor.id}`} className="absolute top-[10%] left-[10%] md:left-[20%]"
                 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0, transition: {delay: 0.3} }} exit={{ opacity: 0, x: -50 }}>
                 <FloatingElement src={flavor.assets.sideBowlTopLeft} size="sm" delay={0} duration={4} className="border-2 border-white/20" />
              </motion.div>
              
              <motion.div key={`br-${flavor.id}`} className="absolute bottom-[20%] right-[10%] md:right-[20%]"
                 initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0, transition: {delay: 0.4} }} exit={{ opacity: 0, x: 50 }}>
                 <FloatingElement src={flavor.assets.sideBowlTopRight} size="sm" delay={1} duration={5} className="border-2 border-white/20" />
              </motion.div>

              <motion.div key={`dl-${flavor.id}`} className="absolute bottom-[15%] left-[5%] md:left-[15%]"
                 initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, transition: {delay: 0.5} }} exit={{ opacity: 0, scale: 0 }}>
                 <FloatingElement src={flavor.assets.decorLeft} size="md" delay={2} rotation={-15} className="border-none shadow-none" />
              </motion.div>

               <motion.div key={`dr-${flavor.id}`} className="absolute top-[15%] right-[5%] md:right-[15%]"
                 initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1, transition: {delay: 0.6} }} exit={{ opacity: 0, scale: 0 }}>
                 <FloatingElement src={flavor.assets.decorRight} size="md" delay={1.5} rotation={15} className="border-none shadow-none" />
              </motion.div>
            </AnimatePresence>
        </div>
      </div>

      {/* --- Product Info & Price --- */}
      {/* Layer 3: Text content. Z-40. */}
      <div className="absolute bottom-12 md:bottom-20 w-full text-center z-40 flex flex-col items-center">
         <AnimatePresence mode="wait">
            <motion.div
               key={flavor.id}
               variants={textVariants}
               initial="enter"
               animate="center"
               exit="exit"
               className="flex flex-col items-center"
            >
               <motion.span 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="text-yellow-400 font-['Oswald'] tracking-[0.3em] uppercase text-xs md:text-sm mb-3 border border-yellow-400/30 px-3 py-1 rounded-full backdrop-blur-sm"
               >
                 {flavor.subTitle}
               </motion.span>
               
               <h1 className="text-6xl md:text-8xl font-['Anton'] uppercase text-white mb-6 drop-shadow-2xl tracking-wide leading-none">
                 {flavor.name}
               </h1>
               
               <div className="flex items-center gap-8">
                 <span className="text-3xl font-['Oswald'] text-white">{flavor.price}</span>
                 
                 <button 
                   onClick={handleAdd} 
                   className="group relative overflow-hidden rounded-full border border-white/30 px-8 py-3 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-400/10"
                 >
                    <div className="absolute inset-0 bg-yellow-400 transform translate-y-full transition-transform duration-300 group-hover:translate-y-0"></div>
                    <span className="relative flex items-center gap-3 font-['Oswald'] uppercase tracking-[0.2em] text-sm text-white group-hover:text-yellow-400 transition-colors">
                      Add to Cart <Plus size={16} />
                    </span>
                 </button>
               </div>
            </motion.div>
         </AnimatePresence>
      </div>

      {/* --- Controls --- */}
      {/* Layer 4: Controls. Z-50. */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-12 pointer-events-none z-50">
          <button onClick={handlePrev} className="pointer-events-auto w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-yellow-400 hover:border-yellow-400 hover:bg-black/20 transition-all duration-300 backdrop-blur-md group">
             <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button onClick={handleNext} className="pointer-events-auto w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-yellow-400 hover:border-yellow-400 hover:bg-black/20 transition-all duration-300 backdrop-blur-md group">
             <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
      </div>
    </div>
  );
};