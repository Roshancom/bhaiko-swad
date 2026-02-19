import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';
import { MASCOT_IMAGE } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-20 pb-10 px-6 md:px-20 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">

        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-yellow-400 border-2 border-white/20 overflow-hidden">
              <img src={MASCOT_IMAGE} alt="Mascot" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-3xl font-['Anton'] uppercase text-white tracking-wide">Bhaiko Swad</h2>
          </div>
          <p className="text-white/40 font-['Jost'] text-sm leading-relaxed">
            Bringing the authentic taste of the Himalayas to your plate. From steaming Momos to spicy Sekuwa, we serve memories seasoned with tradition.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-['Oswald'] uppercase tracking-widest text-sm mb-6">Explore</h3>
          <ul className="space-y-4 text-white/60 font-['Jost'] text-sm">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Our Heritage</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">The Menu</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Locations</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Merchandise</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-['Oswald'] uppercase tracking-widest text-sm mb-6">Legal</h3>
          <ul className="space-y-4 text-white/60 font-['Jost'] text-sm">
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Cookie Settings</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition-colors">Franchise Info</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-['Oswald'] uppercase tracking-widest text-sm mb-6">Stay Spicy</h3>
          <p className="text-white/40 font-['Jost'] text-xs mb-4">Subscribe for new menu items and exclusive offers.</p>
          <div className="flex border-b border-white/20 pb-2">
            <input type="email" placeholder="Email Address" className="bg-transparent w-full text-white placeholder-white/20 focus:outline-none font-['Jost']" />
            <button className="text-yellow-400 hover:text-white transition-colors"><Send size={16} /></button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
        <p className="text-white/20 text-xs font-['Jost']">© 2024 Bhaiko Swad. All rights reserved.</p>
        <div className="flex gap-6 text-white/40">
          <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
          <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
          <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
          <a href="#" className="hover:text-white transition-colors"><Youtube size={18} /></a>
        </div>
      </div>
    </footer>
  );
};