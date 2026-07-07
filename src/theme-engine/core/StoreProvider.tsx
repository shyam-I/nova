'use client'

import React, { createContext, useContext, ReactNode } from 'react';
import { StoreData } from '../../interfaces/store';

const StoreContext = createContext<StoreData | undefined>(undefined);

export const StoreProvider = ({ children, storeData }: { children: ReactNode; storeData: StoreData }) => {
  return <StoreContext.Provider value={storeData}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
