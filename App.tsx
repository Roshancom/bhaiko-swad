import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FLAVORS } from './constants';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { MenuOverlay } from './components/MenuOverlay';
import { CartSidebar } from './components/CartSidebar';
import { StoryPage } from './components/StoryPage';
import { RecipesPage } from './components/RecipesPage';
import { MerchPage } from './components/MerchPage';
import { ContactPage } from './components/ContactPage';
import { EasterEgg } from './components/EasterEgg';
import { View, CartItem } from './types';

// Subtle transition variants for page views
const pageVariants = {
  initial: { 
    opacity: 0, 
    filter: 'blur(8px)', 
    scale: 0.98 
  },
  animate: { 
    opacity: 1, 
    filter: 'blur(0px)', 
    scale: 1,
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  },
  exit: { 
    opacity: 0, 
    filter: 'blur(8px)', 
    scale: 1.02,
    transition: { 
      duration: 0.5, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  }
};

function App() {
  const [currentFlavorIndex, setCurrentFlavorIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [view, setView] = useState<View>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const nextFlavor = () => {
    setDirection(1);
    setCurrentFlavorIndex((prev) => (prev + 1) % FLAVORS.length);
  };

  const prevFlavor = () => {
    setDirection(-1);
    setCurrentFlavorIndex((prev) => (prev - 1 + FLAVORS.length) % FLAVORS.length);
  };

  // Cart Logic
  const addToCart = (product: { id: string, name: string, price: number, image: string }) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, cartId: Math.random().toString(36).substr(2, 9) }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const currentFlavor = FLAVORS[currentFlavorIndex];
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative w-full h-screen overflow-hidden text-white selection:bg-yellow-400 selection:text-black font-['Jost'] bg-[#0f0f0f]">
      
      {/* --- Global Background Layer --- */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000">
        <AnimatePresence mode="popLayout">
          {view === 'home' && (
            <motion.div
              key={currentFlavor.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className={`absolute inset-0 bg-gradient-to-br ${currentFlavor.colorTheme.background} bg-pattern`}
            />
          )}
          {view !== 'home' && (
             <motion.div
                key="dark-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-black bg-pattern"
             />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none"></div>
      </div>

      <Navbar 
        onMenuClick={() => setIsMenuOpen(true)} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={setView}
        cartCount={cartCount}
      />

      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div 
            key="home" 
            className="absolute inset-0 z-10"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Hero 
              flavor={currentFlavor}
              direction={direction}
              onNext={nextFlavor}
              onPrev={prevFlavor}
              mousePos={mousePos}
              onAddToCart={addToCart}
            />
          </motion.div>
        )}
        
        {view === 'story' && (
          <motion.div 
            key="story" 
            className="absolute inset-0 z-20"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
             <StoryPage />
          </motion.div>
        )}

        {view === 'recipes' && (
          <motion.div 
            key="recipes" 
            className="absolute inset-0 z-20"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
             <RecipesPage />
          </motion.div>
        )}

        {view === 'merch' && (
          <motion.div 
            key="merch" 
            className="absolute inset-0 z-20"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
             <MerchPage onAddToCart={addToCart} />
          </motion.div>
        )}

        {view === 'contact' && (
          <motion.div 
            key="contact" 
            className="absolute inset-0 z-20"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
             <ContactPage />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Overlays */}
      <MenuOverlay 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onNavigate={setView}
      />
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
      
      {/* Hidden Feature */}
      <EasterEgg />

      {/* Global Noise Texture */}
      <div className="bg-noise"></div>

    </div>
  );
}

export default App;