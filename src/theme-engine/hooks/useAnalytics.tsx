'use client'

import React, { createContext, useContext, ReactNode } from 'react';

export interface AnalyticsEvent {
  eventName: 'Product Viewed' | 'Category Viewed' | 'Banner Click' | 'Search' | 'Add To Cart' | 'Wishlist' | 'Checkout Started' | 'Purchase';
  payload?: any;
}

interface AnalyticsContextType {
  track: (event: AnalyticsEvent) => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const AnalyticsProvider = ({ children }: { children: ReactNode }) => {
  const track = (event: AnalyticsEvent) => {
    // In development mode, just log to the console
    console.log(`[Analytics Track]: ${event.eventName}`, event.payload || '');
    // In production mode, this would dispatch to the backend or GTM
  };

  return (
    <AnalyticsContext.Provider value={{ track }}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};
