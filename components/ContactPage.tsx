import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import { Footer } from './Footer';

export const ContactPage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full pt-32 overflow-y-auto pb-0"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 px-6 md:px-20 mb-20">
        
        {/* Info Side */}
        <div className="space-y-8">
          <motion.h1 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="text-5xl md:text-7xl font-['Anton'] uppercase text-white"
           >
             Get in <span className="text-yellow-400">Touch</span>
           </motion.h1>
           <p className="text-white/60 font-['Jost'] text-lg">
             Craving momos? Want to book us for an event? Or just want to say Namaste? Drop us a line.
           </p>

           <div className="space-y-6 pt-8">
              <div className="flex items-center gap-4 text-white">
                 <div className="p-3 bg-white/10 rounded-full"><MapPin className="text-yellow-400" /></div>
                 <div>
                    <h3 className="font-['Oswald'] uppercase text-sm opacity-50">Headquarters</h3>
                    <p className="font-['Jost']">Kathmandu, Nepal</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                 <div className="p-3 bg-white/10 rounded-full"><Mail className="text-yellow-400" /></div>
                 <div>
                    <h3 className="font-['Oswald'] uppercase text-sm opacity-50">Email</h3>
                    <p className="font-['Jost']">namaste@bhaikoswad.com</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                 <div className="p-3 bg-white/10 rounded-full"><Phone className="text-yellow-400" /></div>
                 <div>
                    <h3 className="font-['Oswald'] uppercase text-sm opacity-50">Phone</h3>
                    <p className="font-['Jost']">+977 1 444 5555</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Form Side */}
        <motion.form 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 p-8 rounded-2xl border border-white/10 space-y-6"
        >
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 font-['Oswald']">Name</label>
            <input type="text" className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="Ram Bahadur" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 font-['Oswald']">Email</label>
            <input type="email" className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="ram@example.com" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50 mb-2 font-['Oswald']">Message</label>
            <textarea rows={4} className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="Your message..."></textarea>
          </div>
          <button type="button" className="w-full py-4 bg-yellow-400 text-black font-bold uppercase font-['Oswald'] tracking-widest hover:bg-white transition-colors rounded-lg flex items-center justify-center gap-2">
            Send Message <Send size={18} />
          </button>
        </motion.form>

      </div>
      <Footer />
    </motion.div>
  );
};