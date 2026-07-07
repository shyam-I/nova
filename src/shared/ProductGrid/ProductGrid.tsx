'use client'

import React from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { Product } from '../../interfaces/store';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';

interface ProductGridProps {
  products: Product[];
  title: string;
  description?: string;
  variant?: string;
}

export const ProductGrid = ({ products, title, description, variant = 'modern' }: ProductGridProps) => {
  const { config, tokens } = useTheme();

  return (
    <section className={`bg-background ${tokens.spacing.sectionPadding} min-h-[60vh]`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">{title}</h1>
          {description && (
            <p className="text-muted-foreground text-lg max-w-2xl">{description}</p>
          )}
        </div>

        {products.length === 0 ? (
          <div className="py-24 text-center text-muted-foreground text-lg">
            No products found matching your criteria.
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${tokens.spacing.gapMedium}`}
          >
            {products.map((product) => (
              <ProductCard key={product.id} product={product} variant={config.variants.productCard} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
