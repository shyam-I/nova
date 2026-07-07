'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { ProductCard } from '../ProductCard/ProductCard';
import Link from 'next/link';

interface FeaturedProductsProps {
  variant?: string;
}

export const FeaturedProducts = ({ variant = 'elegant' }: FeaturedProductsProps) => {
  const store = useStore();
  const { config, tokens } = useTheme();

  return (
    <section className={`bg-background ${tokens.spacing.sectionPadding}`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-3">Featured</p>
            <h2 className="text-5xl lg:text-6xl font-serif font-bold leading-tight text-foreground" style={{ letterSpacing: '-0.02em' }}>
              Selected for you
            </h2>
          </div>
          <Link href="/collection/trending">
            <button className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors hidden lg:block">
              Shop featured →
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {store.products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} variant={config.variants.productCard} />
          ))}
        </div>
      </div>
    </section>
  );
};
