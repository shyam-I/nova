'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroProps {
  variant?: string;
}

export const Hero = ({ variant = 'split' }: HeroProps) => {
  const store = useStore();
  const { config } = useTheme();

  return (
    <section className="relative min-h-[90vh] flex items-center bg-background pt-16">
      
      {/* Background Image full width for modern look */}
      <div className="absolute inset-0 z-0">
        <img 
          src={store.heroImage} 
          alt="Hero Background" 
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className={`relative z-10 ${config.layout.maxWidth} mx-auto ${config.layout.containerPadding} w-full`}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl space-y-6 lg:space-y-8 text-white"
        >
          <div className="text-sm font-medium tracking-widest text-white/80 uppercase">The Winter Collection</div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight" style={{ letterSpacing: '-0.02em' }}>
            {store.tagline || 'Considered goods for modern living.'}
          </h1>
          <p className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-xl">
            Discover a curated selection of premium electronics, furniture, and home accessories designed to elevate your everyday experience.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-4">
            <Link href="/category/all">
              <button className="bg-white text-black rounded-full px-10 py-4 font-semibold hover:bg-white/90 transition-all w-full sm:w-auto text-center">
                Shop the Collection
              </button>
            </Link>
            <Link href="/collection/new">
              <button className="text-white border border-white/30 rounded-full px-10 py-4 font-semibold hover:bg-white/10 transition-colors text-center w-full sm:w-auto">
                Explore New Arrivals
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

    </section>
  );
};
