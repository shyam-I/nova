const fs = require('fs');
const path = require('path');

const componentsDir = 'd:/project/NOVA/src/themes/nova/components';

const components = [
  { name: 'HeroSection', folder: 'Hero', file: 'Hero', exportName: 'Hero' },
  { name: 'HeaderSection', folder: 'Header', file: 'Header', exportName: 'Header' },
  { name: 'FooterSection', folder: 'Footer', file: 'Footer', exportName: 'Footer' },
  { name: 'FeaturedCollectionSection', folder: 'Collections', file: 'Collections', exportName: 'Collections' },
  { name: 'TrendingProductsSection', folder: 'ProductGrid', file: 'ProductGrid', exportName: 'ProductGrid' },
  { name: 'NewsletterSection', folder: 'Newsletter', file: 'Newsletter', exportName: 'Newsletter' },
  { name: 'ProductGridSection', folder: 'ProductGrid', file: 'ProductGrid', exportName: 'ProductGrid' },
  { name: 'CategoriesSection', folder: 'Categories', file: 'Categories', exportName: 'Categories' },
  { name: 'FeaturedProductsSection', folder: 'FeaturedProducts', file: 'FeaturedProducts', exportName: 'FeaturedProducts' },
  { name: 'GallerySection', folder: 'ProductDetails', file: 'ProductDetails', exportName: 'ProductDetails' },
  { name: 'ProductInfoSection', folder: 'ProductDetails', file: 'ProductDetails', exportName: 'ProductDetails' },
  { name: 'ReviewsSection', folder: 'Reviews', file: 'Reviews', exportName: 'Reviews' },
  { name: 'RelatedProductsSection', folder: 'ProductGrid', file: 'ProductGrid', exportName: 'ProductGrid' },
  { name: 'BreadcrumbSection', folder: 'Header', file: 'Header', exportName: 'Header' },
  { name: 'CategoryBannerSection', folder: 'Hero', file: 'Hero', exportName: 'Hero' },
  { name: 'SearchSection', folder: 'Search', file: 'SearchOverlay', exportName: 'SearchOverlay' },
  { name: 'CartSection', folder: 'Cart', file: 'CartDrawer', exportName: 'CartDrawer' },
];

components.forEach(c => {
  const content = `import React from 'react';
import { ${c.exportName} } from '../../../shared/${c.folder}/${c.file}';

export default function ${c.name}(props: any) {
  return <${c.exportName} variant="nova" {...props} />;
}
`;
  fs.writeFileSync(path.join(componentsDir, `${c.name}.tsx`), content);
});

console.log('Component files fixed successfully');
