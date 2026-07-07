'use client'

import React, { ReactNode } from 'react';
import { themeRegistry } from './ThemeRegistry';
import { ThemeProvider } from './ThemeProvider';
import { StoreProvider } from './StoreProvider';
import { CartProvider } from '../hooks/useCart';
import { WishlistProvider } from '../hooks/useWishlist';
import { SearchProvider } from '../hooks/useSearch';
import { AnalyticsProvider } from '../hooks/useAnalytics';
import { mockStoreData } from '../../data/mockStore';

interface ThemeEngineProviderProps {
  children: ReactNode;
  themeId?: string;
  storeMode?: 'mock' | 'backend';
  apiUrl?: string;
}

/**
 * The single entry point for the entire storefront architecture.
 * This guarantees that all contexts are wrapped in the exact required order.
 */
export const ThemeEngineProvider = ({ 
  children, 
  themeId = 'nova',
  storeMode = 'mock',
  apiUrl
}: ThemeEngineProviderProps) => {
  // 1. Resolve Theme Config from Registry
  const themeState = themeRegistry.getTheme(themeId);

  // Use mockStoreData for mock mode, or fetch from API if backend mode (mocked for now)
  const storeDataToUse = storeMode === 'mock' ? mockStoreData : mockStoreData;

  return (
    <ThemeProvider theme={themeState}>
      <StoreProvider storeData={storeDataToUse}>
        <CartProvider>
          <WishlistProvider>
            <SearchProvider>
              <AnalyticsProvider>
                {children}
              </AnalyticsProvider>
            </SearchProvider>
          </WishlistProvider>
        </CartProvider>
      </StoreProvider>
    </ThemeProvider>
  );
};
