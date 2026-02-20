import React from 'react';
import { motion } from 'framer-motion';
import { BrandTicker } from './BrandTicker';
import { Footer } from './Footer';

export const StoryPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full pt-32 overflow-y-auto pb-0 scrollbar-hide bg-[#0f0f0f]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-20">

        {/* Header Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-yellow-400 font-['Oswald'] tracking-[0.3em] uppercase text-sm block mb-4"
            >
              Our Origins
            </motion.span>
            <div className="flex flex-col mb-8 overflow-hidden">
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-6xl md:text-8xl font-['Anton'] uppercase text-white drop-shadow-lg leading-[0.9]"
              >
                Taste of the
              </motion.span>
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                className="text-6xl md:text-8xl font-['Anton'] uppercase leading-[0.9] stroke-text"
                style={{
                  WebkitTextFillColor: 'transparent',
                  WebkitTextStroke: "2px #FACC15",
                  letterSpacing: "0.02em"
                }}
              >
                Himalayas
              </motion.span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/80 font-['Jost'] text-lg leading-relaxed space-y-6 max-w-lg"
            >
              <p>
                Bhaiko Swad started as a humble street stall in the bustling streets of Kathmandu. "Bhaiko Swad" translates to "Brother's Taste" – invoking the feeling of home-cooked comfort food served with love.
              </p>
              <div className="pt-4">
                <div className="h-1 w-20 bg-yellow-400"></div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-yellow-400 blur-[100px] opacity-[0.08] pointer-events-none"></div>
            <img
              src="/images/steamed-momos-wontons-1957616-hero-01-1c59e22bad0347daa8f0dfe12894bc3c.jpg"
              alt="Street Food Cooking"
              className="rounded-2xl shadow-2xl border-4 border-white/10 relative z-10 rotate-2 hover:rotate-0 transition-transform duration-500 w-full aspect-video object-cover"
            />
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-y border-white/10 py-12">
          <div className="text-center">
            <h3 className="text-4xl font-['Anton'] text-yellow-400 mb-2">2025</h3>
            <p className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Established</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-['Anton'] text-yellow-400 mb-2">2</h3>
            <p className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Cities</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-['Anton'] text-yellow-400 mb-2">1000+</h3>
            <p className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Momos Served</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-['Anton'] text-yellow-400 mb-2">100%</h3>
            <p className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Authentic</p>
          </div>
        </div>

      </div>

      {/* Marquee */}
      <BrandTicker />

      <div className="max-w-7xl mx-auto px-6 md:px-20 mt-24 mb-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute top-10 -left-10 w-full h-full border-2 border-yellow-400/30 rounded-2xl z-0"></div>
            <img
              src="/images/Chicken-Sekuwa-recipe-1024x693.jpg"
              alt="Spices"
              className="rounded-2xl shadow-xl relative z-10 w-full aspect-square md:aspect-auto object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-['Anton'] text-white uppercase">The Secret is in the <span className="text-yellow-400">Achar</span></h2>
            <p className="text-white/70 font-['Jost'] text-lg">
              Our momos and laphing are famous not just for the fillings, but for the fiery, tangy, and savory sauces they are served with. We grind our spices daily to ensure that every bite transports you to the lively streets of Kathmandu.
            </p>
            <p className="text-white/70 font-['Jost'] text-lg">
              From the smoky aroma of Sekuwa to the sweet creamy texture of JuJu Dhau, every dish is a tribute to our heritage.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </motion.div>
  );
};