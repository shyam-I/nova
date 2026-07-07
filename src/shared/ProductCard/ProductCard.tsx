'use client'

import React from 'react';
import { Star, Heart } from 'lucide-react';
import { Product } from '../../interfaces/store';
import { motion } from 'framer-motion';
import { useCart } from '../../theme-engine/hooks/useCart';
import { useWishlist } from '../../theme-engine/hooks/useWishlist';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  variant?: string;
}

export const ProductCard = ({ product, variant = 'modern' }: ProductCardProps) => {
  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  const isWished = isInWishlist(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer flex flex-col h-full"
    >
      <Link href={`/product/${product.id}`} className="block relative mb-4 rounded-2xl overflow-hidden bg-secondary aspect-[3/4] flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {product.badge && (
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-1 rounded-sm leading-tight uppercase tracking-wider">
              {product.badge}
            </span>
          )}
          {product.discount && (
            <span className="bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded-sm leading-tight uppercase tracking-wider">
              {product.discount}
            </span>
          )}
        </div>
        
        <button 
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            isWished 
              ? 'bg-accent/10 text-accent hover:bg-accent/20' 
              : 'bg-white/50 text-foreground hover:bg-white'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart size={16} className={isWished ? 'fill-accent' : ''} />
        </button>
      </Link>
      
      <div className="flex-1 flex flex-col">
        <Link href={`/product/${product.id}`} className="mb-2">
          <h3 className="text-foreground font-serif text-base leading-tight line-clamp-1 hover:underline">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-semibold text-sm">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-muted-foreground line-through text-xs">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs mb-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}
                strokeWidth={2}
              />
            ))}
          </div>
          <span className="text-muted-foreground font-medium">{product.rating}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{product.reviews.toLocaleString()}</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 mt-auto">
          <button 
            onClick={handleAddToCart}
            className="flex-1 bg-white text-foreground border border-border hover:border-foreground hover:bg-muted/30 transition-all rounded-full py-2.5 text-xs font-semibold uppercase tracking-wider"
          >
            Add to Cart
          </button>
          <Link href="/checkout" onClick={handleAddToCart} className="flex-1 block">
            <button className="w-full h-full bg-foreground text-background hover:bg-foreground/90 transition-all rounded-full py-2.5 text-xs font-semibold uppercase tracking-wider">
              Buy Now
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
