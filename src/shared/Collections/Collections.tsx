'use client'

import React, { useState } from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '../ProductCard/ProductCard';

interface CollectionsProps {
  variant?: string;
}

export const Collections = ({ variant = 'tabs' }: CollectionsProps) => {
  const store = useStore();
  const { config, tokens } = useTheme();
  
  if (!store.collections || store.collections.length === 0) return null;

  const [activeCollectionId, setActiveCollectionId] = useState(store.collections[0].id);

  const activeCollection = store.collections.find(c => c.id === activeCollectionId);
  const activeProducts = store.products.filter(p => activeCollection?.productIds.includes(p.id));

  return (
    <section className={`bg-background ${tokens.spacing.sectionPadding}`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Curated Collections</h2>
            <p className="text-muted-foreground mt-2 max-w-xl">
              Explore our hand-picked selections for the season.
            </p>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {store.collections.map((collection) => (
              <button
                key={collection.id}
                onClick={() => setActiveCollectionId(collection.id)}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-medium transition-all ${
                  activeCollectionId === collection.id
                    ? 'bg-foreground text-background shadow-md'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {collection.name}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCollectionId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ${tokens.spacing.gapMedium}`}
          >
            {activeProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant={config.variants.productCard} />
            ))}
          </motion.div>
        </AnimatePresence>
        
      </div>
    </section>
  );
};
