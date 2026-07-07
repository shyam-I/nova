'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import Link from 'next/link';

export const Footer = () => {
  const store = useStore();
  const { config } = useTheme();

  return (
    <footer className="bg-foreground text-background pt-24 pb-12">
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-24">
          
          <div className="lg:col-span-2 space-y-6">
            <div className="text-3xl font-serif font-bold tracking-tight">
              {store.name}
            </div>
            <p className="text-background/70 max-w-sm leading-relaxed">
              {store.tagline || 'Premium minimalist goods for modern living.'}
            </p>
            <div className="flex gap-4 pt-4">
              {store.socialLinks.map((link, index) => (
                <a 
                  key={index} 
                  href={link.url}
                  className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-all"
                  aria-label={link.platform}
                >
                  {/* Simplistic text icon as placeholder for SVGs */}
                  <span className="text-xs font-bold">{link.platform.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Shop</h4>
            <ul className="space-y-4 text-background/70">
              <li><Link href="/category/all" className="hover:text-background transition-colors">All Products</Link></li>
              <li><Link href="/collection/new" className="hover:text-background transition-colors">New Arrivals</Link></li>
              <li><Link href="/collection/trending" className="hover:text-background transition-colors">Trending</Link></li>
              {store.categories.slice(0, 3).map(c => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}`} className="hover:text-background transition-colors">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Information</h4>
            <ul className="space-y-4 text-background/70">
              <li><Link href="/about" className="hover:text-background transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-background transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-background transition-colors">FAQ</Link></li>
              <li><Link href="/policies" className="hover:text-background transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-background/70">
              <li>{store.contact.address}</li>
              <li>{store.contact.email}</li>
              <li>{store.contact.phone}</li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-background/20 text-sm text-background/50">
          <p>© {new Date().getFullYear()} {store.name}. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/policies" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link href="/policies" className="hover:text-background transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
