'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';

interface CategoriesProps {
  variant?: string;
}

import Link from 'next/link';

export const Categories = ({ variant = 'cards' }: CategoriesProps) => {
  const store = useStore();
  const { config, tokens } = useTheme();

  return (
    <section className={`bg-background ${tokens.spacing.sectionPadding}`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-3">Browse</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-foreground" style={{ letterSpacing: '-0.02em' }}>
              Shop by category
            </h2>
          </div>
          <Link href="/category/all">
            <button className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors hidden lg:block">
              View all →
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {store.categories.map((category, idx) => (
            <Link key={category.id} href={`/category/${category.id}`}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group cursor-pointer relative h-[400px] rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 z-10 flex items-center justify-between">
                  <h3 className="text-white font-serif text-2xl font-bold">{category.name}</h3>
                  <span className="text-white/80 text-sm font-medium bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                    {category.count} items
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
