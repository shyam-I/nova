'use client'

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, X } from 'lucide-react';
import { useSearch } from '../../theme-engine/hooks/useSearch';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { ProductCard } from '../ProductCard/ProductCard';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import Link from 'next/link';

export const SearchOverlay = () => {
  const { isOpen, closeSearch, searchQuery, setSearchQuery } = useSearch();
  const store = useStore();
  const { config, tokens } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : store.products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/95 backdrop-blur-md z-[100] flex flex-col"
        >
          <div className="h-24 border-b border-border flex items-center px-6 md:px-12">
            <div className="flex-1 max-w-4xl mx-auto flex items-center gap-4">
              <SearchIcon size={24} className="text-muted-foreground" />
              <input 
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, collections, categories..."
                className="flex-1 bg-transparent border-none outline-none text-2xl font-serif text-foreground placeholder:text-muted"
              />
              <button onClick={closeSearch} className="text-foreground p-2 bg-secondary rounded-full hover:bg-secondary/80">
                <X size={24} />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-6 py-12 md:px-12">
            <div className="max-w-7xl mx-auto">
              {searchQuery.trim() === '' ? (
                <div className="text-center mt-24">
                  <h3 className="text-2xl font-serif text-muted-foreground">Start typing to search our catalog.</h3>
                  <div className="mt-8 flex justify-center gap-4 flex-wrap">
                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Popular:</span>
                    <button onClick={() => setSearchQuery('Headphones')} className="text-sm font-medium hover:underline">Headphones</button>
                    <button onClick={() => setSearchQuery('Chair')} className="text-sm font-medium hover:underline">Chair</button>
                    <button onClick={() => setSearchQuery('Watch')} className="text-sm font-medium hover:underline">Watch</button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-end mb-8">
                    <h2 className="text-xl font-serif font-bold">Results for "{searchQuery}"</h2>
                    <span className="text-muted-foreground">{searchResults.length} items</span>
                  </div>
                  
                  {searchResults.length === 0 ? (
                    <div className="py-12 text-center text-muted-foreground text-lg">
                      No products found. Please try another search term.
                    </div>
                  ) : (
                    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${tokens.spacing.gapMedium}`}>
                      {searchResults.map(product => (
                        <div key={product.id} onClick={closeSearch}>
                          <ProductCard product={product} variant={config.variants.productCard} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
