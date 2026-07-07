'use client'

import React from 'react';
import { Search, Heart, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';

import { useCart } from '../../theme-engine/hooks/useCart';
import { useWishlist } from '../../theme-engine/hooks/useWishlist';
import { useSearch } from '../../theme-engine/hooks/useSearch';

interface HeaderProps {
  variant?: string;
}

export const Header = ({ variant = 'modern' }: HeaderProps) => {
  const store = useStore();
  const { config } = useTheme();
  const { openCart, items } = useCart();
  const { openSearch } = useSearch();
  const { itemIds } = useWishlist();

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
    >
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding} h-16 flex items-center justify-between`}>
        <div className="text-xl font-serif font-bold tracking-tight text-foreground">
          <Link href="/">
            {store.logoUrl ? (
              <img src={store.logoUrl} alt={store.name} className="h-8" />
            ) : (
              store.name
            )}
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/category/all" className="text-foreground hover:text-muted-foreground transition-colors">Shop</Link>
          <Link href="/collection/new" className="text-foreground hover:text-muted-foreground transition-colors">New Arrivals</Link>
          <Link href="/collection/trending" className="text-foreground hover:text-muted-foreground transition-colors">Trending</Link>
          <Link href="/about" className="text-foreground hover:text-muted-foreground transition-colors">About</Link>
        </div>

        <div className="flex items-center gap-5">
          <button onClick={openSearch} className="text-foreground hover:text-muted-foreground transition-colors" aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link href="/wishlist" className="relative text-foreground hover:text-muted-foreground transition-colors" aria-label="Favorites">
            <Heart size={20} strokeWidth={1.5} />
            {itemIds.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {itemIds.length}
              </span>
            )}
          </Link>
          <button onClick={openCart} className="relative text-foreground hover:text-muted-foreground transition-colors" aria-label="Cart">
            <ShoppingCart size={20} strokeWidth={1.5} />
            {items.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
