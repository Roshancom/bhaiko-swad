import React from 'react';
import { Menu, Search, ShoppingCart, User } from 'lucide-react';
import { View } from '../types';
import { MASCOT_IMAGE } from '../constants';

interface NavbarProps {
  onMenuClick: () => void;
  onCartClick: () => void;
  onNavigate: (view: View) => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick, onCartClick, onNavigate, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 text-white bg-gradient-to-b from-black/80 to-transparent pointer-events-auto transition-all duration-300">
      {/* Left: Logo & Branding */}
      <div
        className="flex items-center gap-3 select-none cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <div className="w-10 h-10 rounded-full bg-yellow-400 overflow-hidden border-2 border-white/20 group-hover:scale-110 transition-transform duration-300">
          <img src={MASCOT_IMAGE} alt="Bhaiko Mascot" className="w-full h-full object-contain" />
        </div>
        <span className="hidden sm:block font-['Anton'] text-2xl leading-none tracking-wide group-hover:text-yellow-400 transition-colors">BHAIKO SWAD</span>
      </div>

      {/* Center: Hamburger Menu Button (Three-line button) */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <button onClick={onMenuClick} className="group p-2 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center">
          <Menu className="w-8 h-8 md:w-9 md:h-9" />
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button onClick={() => onNavigate('contact')} className="p-2 hover:bg-white/10 rounded-full transition-colors hidden md:block">
          <User className="w-5 h-5" />
        </button>
        <button onClick={onCartClick} className="relative p-2 hover:bg-white/10 rounded-full transition-colors group">
          <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 w-4 h-4 bg-yellow-500 text-black text-[10px] font-bold flex items-center justify-center rounded-full shadow-lg border border-black animate-pulse">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};