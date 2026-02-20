import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, BarChart } from 'lucide-react';
import { Flavor } from '../types';

interface RecipePopupProps {
    isOpen: boolean;
    onClose: () => void;
    flavor: Flavor;
}

export const RecipePopup: React.FC<RecipePopupProps> = ({ isOpen, onClose, flavor }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-2xl bg-[#1a1a1a] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col max-h-[90vh]"
                    >
                        {/* Header with Image */}
                        <div className="relative h-48 md:h-64 shrink-0">
                            <img src={flavor.assets.mainBowl} alt={flavor.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent"></div>
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-yellow-400 hover:text-black transition-colors z-20"
                            >
                                <X size={20} />
                            </button>
                            <div className="absolute bottom-4 left-6">
                                <h2 className="text-4xl font-['Anton'] text-white uppercase tracking-wide leading-none">{flavor.name}</h2>
                                <span className="text-yellow-400 font-['Oswald'] tracking-[0.2em] text-sm uppercase">{flavor.price}</span>
                            </div>
                        </div>

                        {/* Content area */}
                        <div className="p-6 md:p-10 overflow-y-auto space-y-8 scrollbar-hide">
                            {/* Meta Info */}
                            <div className="flex flex-wrap gap-6 border-b border-white/5 pb-6">
                                <div className="flex items-center gap-2">
                                    <Clock size={18} className="text-yellow-400" />
                                    <span className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Prep: {flavor.prepTime}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <BarChart size={18} className="text-yellow-400" />
                                    <span className="text-white/60 text-sm font-['Oswald'] uppercase tracking-widest">Level: {flavor.difficulty}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-white/70 font-['Jost'] text-lg leading-relaxed italic">
                                "{flavor.description}"
                            </p>

                            <div className="grid md:grid-cols-2 gap-10 mt-8">
                                {/* Ingredients */}
                                <div>
                                    <h4 className="text-white font-['Oswald'] uppercase tracking-widest text-lg mb-4 flex items-center gap-3">
                                        <div className="w-6 h-[2px] bg-yellow-400"></div> Ingredients
                                    </h4>
                                    <ul className="space-y-3 font-['Jost'] text-white/80">
                                        {flavor.recipe.ingredients.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="text-yellow-400 mt-1">•</span> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Instructions */}
                                <div>
                                    <h4 className="text-white font-['Oswald'] uppercase tracking-widest text-lg mb-4 flex items-center gap-3">
                                        <div className="w-6 h-[2px] bg-yellow-400"></div> Instructions
                                    </h4>
                                    <div className="space-y-6">
                                        {flavor.recipe.instructions.map((step, idx) => (
                                            <div key={idx} className="flex gap-4">
                                                <span className="text-yellow-400 font-['Anton'] text-xl leading-none">{idx + 1}</span>
                                                <p className="text-white/80 font-['Jost'] text-sm leading-relaxed">{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-white/5 bg-black/20 flex justify-center shrink-0">
                            <button
                                onClick={onClose}
                                className="px-10 py-3 rounded-full bg-yellow-400 text-black font-['Oswald'] uppercase tracking-widest hover:bg-white transition-colors"
                            >
                                Back to Menu
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
