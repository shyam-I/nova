import { ThemeTokens } from '../../theme-engine/types/theme';

export const novaTokens: ThemeTokens = {
  colors: {
    background: '#FAF9F6', // Soft warm beige/cream
    foreground: '#1A1818', // Deep brown/black
    primary: '#1A1818',
    primaryForeground: '#FFFFFF',
    secondary: '#F5E6DA', // Soft beige for cards
    secondaryForeground: '#1A1818',
    muted: '#EAE5E0',
    mutedForeground: '#6B655F',
    accent: '#B06544', // Terra cotta / rust accent
    accentForeground: '#FFFFFF',
    border: '#E3DFD9',
  },
  typography: {
    fontFamilySerif: '"Playfair Display", Georgia, serif',
    fontFamilySans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  spacing: {
    sectionPadding: '6rem',
    gapSmall: '1rem',
    gapMedium: '2rem',
    gapLarge: '3rem',
  },
  borderRadius: {
    small: '0.375rem',
    medium: '0.75rem',
    large: '1rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
  },
  animations: {
    transitionFast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    transitionNormal: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    transitionSlow: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
  transitions: {
    default: 'all 300ms ease',
    smooth: 'all 500ms ease-out',
  }
};
