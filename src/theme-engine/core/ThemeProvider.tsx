'use client'

import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { ThemeState, ThemeConfig, ThemeTokens, ThemeSettings, ThemeManifest, SectionType } from '../types/theme';

interface ThemeContextType {
  manifest: ThemeManifest;
  config: ThemeConfig;
  tokens: ThemeTokens;
  sections: SectionType[];
  activeSettings: ThemeSettings;
  isPreviewMode: boolean;
  updateSettings?: (newSettings: ThemeSettings) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  theme: ThemeState;
}

export const ThemeProvider = ({ children, theme }: ThemeProviderProps) => {
  const [activeSettings, setActiveSettings] = useState<ThemeSettings>(theme.activeSettings);

  useEffect(() => {
    // Inject theme tokens as CSS variables into the document root
    const root = document.documentElement;
    
    // Colors
    Object.entries(theme.tokens.colors).forEach(([key, value]) => {
      const cssKey = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      root.style.setProperty(cssKey, value);
    });

    // Typography
    root.style.setProperty('--font-serif', theme.tokens.typography.fontFamilySerif);
    root.style.setProperty('--font-sans', theme.tokens.typography.fontFamilySans);
    
    // Spacing, Border Radius, etc could be injected here if needed

  }, [theme.tokens]);

  const updateSettings = (newSettings: ThemeSettings) => {
    if (theme.isPreviewMode) {
      setActiveSettings(newSettings);
    }
  };

  return (
    <ThemeContext.Provider value={{ 
      manifest: theme.manifest,
      config: theme.config, 
      tokens: theme.tokens, 
      sections: theme.sections,
      activeSettings, 
      isPreviewMode: theme.isPreviewMode, 
      updateSettings 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
