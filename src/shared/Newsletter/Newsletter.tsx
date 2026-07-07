'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';

interface NewsletterProps {
  variant?: string;
}

export const Newsletter = ({ variant = 'contrast' }: NewsletterProps) => {
  const { config } = useTheme();

  return (
    <section className={`py-24 bg-[#2B1F17]`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <h2 className="text-5xl lg:text-6xl font-serif font-bold text-white mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
          Quiet news, delivered monthly.
        </h2>
        <p className="text-lg text-gray-300 mb-12">
          Product drops, thoughtful essays, and the occasional early access. No spam — we hate it too.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto justify-center">
          <input
            type="email"
            placeholder="you@domain.com"
            className="flex-1 bg-white text-foreground px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent w-full min-w-0 text-sm"
            style={{ minHeight: '48px' }}
          />
          <button className="bg-accent hover:opacity-90 transition-opacity text-white px-8 py-3 rounded-full font-semibold whitespace-nowrap" style={{ minHeight: '48px' }}>
            Subscribe →
          </button>
        </div>
      </motion.div>
    </section>
  );
};
