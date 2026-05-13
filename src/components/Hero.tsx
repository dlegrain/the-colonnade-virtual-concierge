import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Star } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative w-full px-12 mt-12 mb-20">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="flex items-center gap-2 text-gold">
            {[1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            <span className="text-[10px] tracking-[0.4em] font-medium ml-4 uppercase text-slate-400">Luxury Boutique Residence</span>
          </div>
          
          <div className="space-y-4">
             <h1 className="font-serif text-6xl lg:text-8xl leading-[1] font-light">
               The <span className="italic block text-gold">Colonnade</span>
             </h1>
             <p className="text-xl text-slate-300 font-light tracking-wide italic">Little Venice, London</p>
          </div>
          
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="tracking-widest uppercase text-[11px]">2 Warrington Crescent, W9 1ER</span>
          </div>
          
          <p className="text-slate-400 leading-relaxed max-w-md font-light text-lg">
            Tradition and comfort are perfectly combined in this historic residence. Experience a hidden gem where every guest is treated with timeless British hospitality.
          </p>
          
          <div className="pt-8 flex gap-10">
            <div className="space-y-1">
              <span className="block text-2xl font-serif text-white">24/7</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold">Concierge</span>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="space-y-1">
              <span className="block text-2xl font-serif text-white">Bespoke</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold">Experience</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="relative aspect-square overflow-hidden rounded-[80px] shadow-2xl border border-white/5"
        >
          <img 
            src="https://images.unsplash.com/photo-1541336032412-2048a678540d?q=80&w=1974&auto=format&fit=crop" 
            alt="London Townhouse" 
            className="w-full h-full object-cover grayscale opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-32 h-32 rounded-full border border-gold/30 flex items-center justify-center backdrop-blur-sm bg-white/5">
                <span className="font-serif text-5xl text-gold italic">C</span>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
