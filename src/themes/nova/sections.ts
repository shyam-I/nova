import { SectionType } from '../../theme-engine/types/theme';

export const pageSections: Record<string, SectionType[]> = {
  home: [
    'hero',
    'categories',
    'featuredProducts',
    'newsletter',
    'footer'
  ],
  category: [
    'header',
    'breadcrumb',
    'categoryBanner',
    'productGrid',
    'footer'
  ],
  collection: [
    'header',
    'breadcrumb',
    'collectionBanner',
    'productGrid',
    'footer'
  ],
  product: [
    'header',
    'gallery',
    'productInfo',
    'reviews',
    'relatedProducts',
    'footer'
  ],
  search: ['header', 'search', 'productGrid', 'footer'],
  cart: ['header', 'cart', 'footer'],
  checkout: ['header', 'checkout', 'footer'],
  wishlist: ['header', 'wishlist', 'footer'],
  about: ['header', 'about', 'footer'],
  contact: ['header', 'contact', 'footer'],
  privacy: ['header', 'privacy', 'footer'],
  refund: ['header', 'refund', 'footer'],
  shipping: ['header', 'shipping', 'footer'],
  terms: ['header', 'terms', 'footer'],
  notFound: ['header', 'notFound', 'footer']
};

export const sections: SectionType[] = pageSections.home;
