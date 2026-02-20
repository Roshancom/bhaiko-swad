import React from 'react';
import { motion } from 'framer-motion';
import { RECIPES } from '../constants';
import { Clock, ArrowRight } from 'lucide-react';
import { Footer } from './Footer';

interface RecipesPageProps {
  onAddToCart: (product: { id: string, name: string, price: number, image: string }) => void;
}

export const RecipesPage: React.FC<RecipesPageProps> = ({ onAddToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full pt-32 overflow-y-auto pb-0 scrollbar-hide"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <span className="text-yellow-400 font-['Oswald'] tracking-[0.3em] uppercase text-sm">Culinary Inspirations</span>
          <h1 className="text-5xl md:text-7xl font-['Anton'] uppercase text-white mt-2">
            Signature <span className="text-transparent stroke-text" style={{ WebkitTextStroke: "1px white" }}>Creations</span>
          </h1>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-x-8 gap-y-24 pb-20">
          {RECIPES.map((recipe, i) => (
            <motion.div
              key={recipe.id}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1, type: 'spring', damping: 20 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              {/* Plate Container */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 mb-10 perspective-1000">
                {/* The Plate Shadow - moves independently to create depth */}
                <div className="absolute inset-4 bg-black/60 blur-2xl rounded-full z-0 transform translate-y-4 scale-90 group-hover:translate-y-12 group-hover:scale-100 group-hover:opacity-40 transition-all duration-700 ease-out"></div>

                {/* The Plate Structure */}
                <div className="relative w-full h-full rounded-full bg-[#f0f0f0] p-4 shadow-2xl z-10 transition-transform duration-700 ease-out group-hover:rotate-6 group-hover:-translate-y-4">
                  {/* Outer Rim Gradient */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white via-gray-100 to-gray-300 pointer-events-none"></div>

                  {/* Inner Recess / Rim Detail */}
                  <div className="relative w-full h-full rounded-full bg-white p-3 shadow-[inset_0_4px_12px_rgba(0,0,0,0.1)] border border-white/50">

                    {/* Image Container with Overflow Hidden */}
                    <div className="w-full h-full rounded-full overflow-hidden relative bg-gray-100 shadow-inner">
                      {/* Food Image - Tilted and scaled */}
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-full object-cover scale-[1.15] rotate-12 group-hover:scale-[1.25] group-hover:rotate-0 transition-all duration-1000 ease-in-out origin-center"
                      />

                      {/* Plate Gloss/Reflection - Top Left */}
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-80 pointer-events-none z-20"></div>

                      {/* Subtle Bottom Shadow inside plate for depth */}
                      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-20 mix-blend-multiply"></div>
                    </div>
                  </div>
                </div>

                {/* Difficulty Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="absolute -top-2 -right-2 z-30 bg-yellow-400 text-black font-bold font-['Oswald'] text-xs px-3 py-1 rounded-full shadow-lg uppercase tracking-wider border-2 border-white group-hover:scale-110 transition-transform"
                >
                  {recipe.difficulty}
                </motion.div>
              </div>

              {/* Text Content */}
              <div className="space-y-3 relative z-10 max-w-[280px]">
                <div className="flex items-center justify-center gap-2 text-white/50 text-xs font-['Oswald'] uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock size={14} className="text-yellow-400" /> {recipe.time}</span>
                  <span className="text-yellow-400 font-bold ml-2">Rs. {recipe.price}</span>
                </div>

                <h3 className="text-3xl font-['Anton'] uppercase text-white group-hover:text-yellow-400 transition-colors leading-tight">
                  {recipe.title}
                </h3>

                <p className="text-white/70 font-['Jost'] text-sm leading-relaxed opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {recipe.description}
                </p>

                <div className="pt-2 flex flex-col gap-3">
                  <button
                    onClick={() => onAddToCart({ id: recipe.id, name: recipe.title, price: recipe.price, image: recipe.image })}
                    className="w-full py-2 bg-yellow-400 text-black font-['Oswald'] uppercase tracking-widest text-xs font-bold rounded-full hover:bg-white transition-colors"
                  >
                    Add to Cart
                  </button>
                  <button className="text-white/60 text-[10px] font-['Oswald'] uppercase tracking-[0.2em] border-b border-transparent hover:border-white/20 pb-0.5 hover:text-white transition-all flex items-center gap-2 mx-auto">
                    View Recipe <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </motion.div>
  );
};