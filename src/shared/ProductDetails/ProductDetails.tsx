'use client'

import React, { useState } from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { motion } from 'framer-motion';
import { Star, Heart, Minus, Plus, ChevronRight, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '../../theme-engine/hooks/useCart';
import { useWishlist } from '../../theme-engine/hooks/useWishlist';
import Link from 'next/link';
import { Product } from '../../interfaces/store';

interface ProductDetailsProps {
  productId: string;
}

export const ProductDetails = ({ productId }: ProductDetailsProps) => {
  const store = useStore();
  const { config, tokens } = useTheme();
  const { addItem, openCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const product = store.products.find(p => p.id === productId);
  
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  if (!product) return <div className="py-24 text-center">Product not found.</div>;

  const isWished = isInWishlist(product.id);
  const images = product.images?.length ? product.images : [product.image];

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className={`bg-background min-h-screen pt-24 ${tokens.spacing.sectionPadding}`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href={`/category/${product.categoryId}`} className="hover:text-foreground transition-colors">
            {store.categories.find(c => c.id === product.categoryId)?.name || 'Category'}
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse lg:flex-row gap-4">
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible no-scrollbar">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImage === idx ? 'border-foreground' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 bg-secondary rounded-2xl overflow-hidden relative aspect-square lg:aspect-auto">
              <img 
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-6 right-6 p-3 rounded-full backdrop-blur-md transition-all ${
                  isWished 
                    ? 'bg-accent/10 text-accent hover:bg-accent/20' 
                    : 'bg-white/50 text-foreground hover:bg-white'
                }`}
              >
                <Heart size={24} className={isWished ? 'fill-accent' : ''} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              {product.badge && (
                <span className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-sm leading-tight uppercase tracking-wider mb-4">
                  {product.badge}
                </span>
              )}
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground underline cursor-pointer hover:text-foreground transition-colors" onClick={() => setActiveTab('reviews')}>
                  Read {product.reviews.toLocaleString()} Reviews
                </span>
              </div>
            </div>

            <div className="mb-8 flex items-end gap-4">
              <span className="text-3xl font-medium text-foreground">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-lg text-muted-foreground line-through mb-1">${product.oldPrice.toFixed(2)}</span>
              )}
              {product.discount && (
                <span className="text-sm font-bold text-accent mb-1.5 ml-2">{product.discount} OFF</span>
              )}
            </div>

            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6 mb-10 pb-10 border-b border-border">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-full h-14">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-8 text-center font-medium text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-14 h-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-foreground text-background hover:bg-foreground/90 transition-colors h-14 rounded-full font-semibold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
              
              <button className="w-full bg-accent text-white hover:bg-accent/90 transition-colors h-14 rounded-full font-semibold uppercase tracking-wider">
                Buy It Now
              </button>
            </div>

            <div className="space-y-4 text-sm font-medium text-foreground">
              <div className="flex items-center gap-3">
                <Truck size={20} className="text-muted-foreground" />
                <span>Free shipping and returns on all orders over $100.</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-muted-foreground" />
                <span>Includes 1-year limited warranty.</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-border pt-16">
          <div className="flex gap-8 border-b border-border mb-12">
            {(['description', 'specs', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-medium capitalize transition-colors relative ${
                  activeTab === tab ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'description' && (
              <div className="max-w-3xl text-lg text-muted-foreground leading-relaxed">
                <p>{product.description}</p>
                <p className="mt-6">Designed with meticulous attention to detail, the {product.name} seamlessly blends functionality with modern aesthetics. Perfect for those who appreciate premium quality and considered design in their everyday lives.</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-2xl">
                {product.specs?.length ? (
                  <div className="divide-y divide-border border-y border-border">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="flex py-4">
                        <span className="w-1/3 font-medium text-foreground">{spec.name}</span>
                        <span className="w-2/3 text-muted-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-lg">No specifications available for this product.</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-4xl">
                {product.customerReviews?.length ? (
                  <div className="space-y-12">
                    {product.customerReviews.map((review) => (
                      <div key={review.id} className="border-b border-border pb-12 last:border-0 last:pb-0">
                        <div className="flex items-center gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={i < review.rating ? 'fill-accent text-accent' : 'text-muted'}
                            />
                          ))}
                        </div>
                        <h4 className="font-medium text-lg mb-2 text-foreground">Exceptional Quality</h4>
                        <p className="text-muted-foreground mb-6 leading-relaxed">"{review.content}"</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="font-medium text-foreground">{review.author}</span>
                          <span className="text-muted-foreground">·</span>
                          <span className="text-muted-foreground">{review.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-lg">No reviews yet for this product.</p>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
