import { ThemeConfig } from '../../theme-engine/types/theme';

export const novaConfig: ThemeConfig = {
  variants: {
    header: 'modern',
    hero: 'split',
    categories: 'cards',
    collections: 'tabs',
    featuredProducts: 'elegant',
    productCard: 'modern',
    reviews: 'minimal',
    newsletter: 'contrast',
    footer: 'corporate',
  },
  layout: {
    maxWidth: 'max-w-7xl',
    containerPadding: 'px-6',
    containerWidth: '100%',
  },
  spacingMode: 'comfortable',
  sectionBehaviour: 'contained',
  defaultSettings: {
    sections: {
      hero: { visible: true, order: 1, enabled: true, settings: {} },
      categories: { visible: true, order: 2, enabled: true, settings: {} },
      collections: { visible: true, order: 3, enabled: true, settings: {} },
      featuredProducts: { visible: true, order: 4, enabled: true, settings: {} },
      reviews: { visible: true, order: 5, enabled: true, settings: {} },
      newsletter: { visible: true, order: 6, enabled: true, settings: {} },
      promotionalBanners: { visible: false, order: 7, enabled: false, settings: {} },
    }
  }
};
