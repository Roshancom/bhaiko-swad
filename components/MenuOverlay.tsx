import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { View } from '../types';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: View) => void;
}

const links: { name: string; view: View }[] = [
  { name: 'Specials', view: 'home' },
  { name: 'Our Story', view: 'story' },
  { name: 'Full Menu', view: 'recipes' },
  { name: 'Shop', view: 'merch' },
  { name: 'Contact', view: 'contact' },
];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose, onNavigate }) => {
  const handleNav = (view: View) => {
    onNavigate(view);
    onClose();
  };

  return (
    <motion.div
      initial={{ y: '-100%' }}
      animate={{ y: isOpen ? 0 : '-100%' }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-[#0a0a0a] z-[60] flex flex-col items-center justify-center text-white"
    >
      <button
        onClick={onClose}
        className="absolute top-8 left-1/2 -translate-x-1/2 p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <X size={32} />
      </button>

      <nav className="flex flex-col items-center gap-6">
        {links.map((link, i) => (
          <motion.button
            key={link.name}
            onClick={() => handleNav(link.view)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="text-4xl md:text-5xl font-['Oswald'] uppercase font-bold hover:text-yellow-400 transition-colors tracking-wider bg-transparent border-none cursor-pointer"
          >
            {link.name}
          </motion.button>
        ))}
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 0.5 : 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 font-['Jost'] tracking-widest text-sm"
      >
        © 2024 BHAIKO SWAD
      </motion.div>
    </motion.div>
  );
};