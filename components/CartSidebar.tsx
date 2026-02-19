import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) => {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" 
        />
      )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-[#121212] text-white z-[70] shadow-2xl flex flex-col border-l border-white/10"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#1a1a1a]">
          <h2 className="font-['Oswald'] text-2xl uppercase tracking-wider flex items-center gap-2">
            Your Bowl <span className="text-sm bg-yellow-500 text-black px-2 py-0.5 rounded-full font-bold">{cart.length}</span>
          </h2>
          <button onClick={onClose} className="hover:text-yellow-400 transition-colors"><X /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
           {cart.length === 0 ? (
             <div className="h-full flex flex-col items-center justify-center text-white/40 font-['Jost']">
               <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <ArrowRight className="opacity-50" />
               </div>
               <p className="mb-4">Your cart is feeling light.</p>
               <button onClick={onClose} className="text-yellow-400 border-b border-yellow-400 pb-1 hover:text-yellow-300">
                 Explore Flavors
               </button>
             </div>
           ) : (
             <AnimatePresence mode="popLayout">
               {cart.map((item) => (
                 <motion.div 
                    key={item.cartId}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
                 >
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg bg-black/20" />
                    <div className="flex-1 flex flex-col justify-between">
                       <div>
                         <h3 className="font-['Oswald'] uppercase tracking-wide text-sm">{item.name}</h3>
                         <p className="text-yellow-400 font-bold font-['Jost']">${item.price.toFixed(2)}</p>
                       </div>
                       <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-black/40 rounded-full px-2 py-1">
                             <button onClick={() => onUpdateQuantity(item.cartId, -1)} className="p-1 hover:text-yellow-400 disabled:opacity-30"><Minus size={12} /></button>
                             <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                             <button onClick={() => onUpdateQuantity(item.cartId, 1)} className="p-1 hover:text-yellow-400"><Plus size={12} /></button>
                          </div>
                          <button onClick={() => onRemove(item.cartId)} className="text-white/40 hover:text-red-400 transition-colors">
                             <Trash2 size={16} />
                          </button>
                       </div>
                    </div>
                 </motion.div>
               ))}
             </AnimatePresence>
           )}
        </div>

        <div className="p-6 border-t border-white/10 bg-[#1a1a1a]">
          <div className="flex justify-between items-center mb-4 font-['Jost']">
            <span className="text-white/60">Subtotal</span>
            <span className="text-2xl font-['Oswald'] font-bold text-yellow-400">${total.toFixed(2)}</span>
          </div>
          <button 
            disabled={cart.length === 0}
            className="w-full py-4 bg-white text-black font-bold uppercase font-['Oswald'] tracking-widest hover:bg-yellow-400 disabled:opacity-50 disabled:hover:bg-white transition-colors flex items-center justify-center gap-2 rounded-lg"
          >
            Checkout <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </>
  );
};