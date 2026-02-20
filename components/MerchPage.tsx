import React from 'react';
import { motion } from 'framer-motion';
import { MERCH } from '../constants';
import { ShoppingBag } from 'lucide-react';
import { Footer } from './Footer';

interface MerchPageProps {
  onAddToCart: (item: any) => void;
}

export const MerchPage: React.FC<MerchPageProps> = ({ onAddToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full pt-32 overflow-y-auto pb-0"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-20 mb-20">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-yellow-400 font-['Oswald'] tracking-[0.3em] uppercase text-sm"
          >
            Trekker&apos;s Essentials
          </motion.span>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-['Anton'] uppercase text-white"
          >
            Bhaiko <span className="stroke-text text-transparent" style={{ WebkitTextStroke: "1px white" }}>Merch</span>
          </motion.h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {MERCH.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#121212] p-4 rounded-xl relative group border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-white/5">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button
                  onClick={() => onAddToCart(item)}
                  className="absolute bottom-4 right-4 p-3 bg-yellow-400 text-black rounded-full shadow-lg translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white active:scale-95"
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest">{item.category}</span>
                  <h3 className="text-xl font-['Oswald'] text-white uppercase mt-1 group-hover:text-yellow-400 transition-colors">{item.name}</h3>
                </div>
                <span className="text-yellow-400 font-bold font-['Jost'] text-lg whitespace-nowrap">Rs. {item.price.toLocaleString()}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mundum Trail CTA Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center bg-white/5 rounded-3xl p-12 md:p-20 border border-white/10"
        >
          <h2 className="text-4xl md:text-6xl font-['Anton'] uppercase text-white mb-6">Start Your Trek Today!</h2>
          <a
            href="https://mundumtrail.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 text-xs font-['Oswald'] uppercase tracking-[0.2em] border-b border-transparent hover:border-white/20 pb-1 hover:text-white transition-all flex items-center gap-2 mx-auto w-fit"
          >
            Visit Mundum Trail <ShoppingBag size={14} className="text-yellow-400" />
          </a>
        </motion.div>
      </div>
      <Footer />
    </motion.div>
  );
};