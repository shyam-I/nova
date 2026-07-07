'use client'

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../theme-engine/hooks/useCart';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import Link from 'next/link';

export const CartDrawer = () => {
  const { isOpen, closeCart, items, updateQuantity, removeItem, total } = useCart();
  const { config } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col border-l border-border"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-serif font-bold text-foreground flex items-center gap-2">
                <ShoppingBag size={20} /> Your Cart
              </h2>
              <button 
                onClick={closeCart} 
                className="text-muted-foreground hover:text-foreground transition-colors p-2 -mr-2 rounded-full hover:bg-secondary"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-muted-foreground">
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p className="text-lg">Your cart is empty.</p>
                  <button onClick={closeCart} className="text-foreground font-medium hover:underline">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-24 h-24 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-foreground leading-tight pr-4">{item.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">${item.price.toFixed(2)}</p>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 p-1"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center gap-3">
                          <div className="flex items-center border border-border rounded-full">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-border bg-background">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-base text-muted-foreground font-medium">Subtotal</span>
                  <span className="text-xl font-serif font-bold text-foreground">${total.toFixed(2)}</span>
                </div>
                <Link href="/checkout" onClick={closeCart}>
                  <button className="w-full bg-foreground text-background hover:bg-foreground/90 transition-colors py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 shadow-lg shadow-foreground/10">
                    Checkout
                  </button>
                </Link>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  Shipping & taxes calculated at checkout.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
