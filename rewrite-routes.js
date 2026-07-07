const fs = require('fs');
const path = require('path');

const themeEngineWrapperPath = 'd:/project/NOVA/src/theme-engine/core/TemplateWrapper.tsx';
const themeEngineWrapperContent = `'use client'

import React from 'react';
import NovaTemplateWrapper from '../../themes/nova/TemplateWrapper';
import { StoreData } from '../../interfaces/store';
// import { useStore } from './StoreProvider';
// import { useTheme } from './ThemeProvider';

interface TemplateWrapperProps {
  page: string;
}

export const TemplateWrapper = ({ page }: TemplateWrapperProps) => {
  // The Theme Engine is responsible for injecting StoreData, ThemeConfig, and ThemeTokens.
  // In a fully integrated backend, this would use context or fetch data based on the resolved merchant.
  
  // For now, if backend integration is not ready, we use a temporary placeholder object in this ONE location.
  const storeData = {} as StoreData;
  const themeConfig = {} as any;
  const themeTokens = {} as any;

  return (
    <NovaTemplateWrapper
      page={page}
      data={storeData}
      config={themeConfig}
      tokens={themeTokens}
    />
  );
};
`;

fs.writeFileSync(themeEngineWrapperPath, themeEngineWrapperContent);
console.log('Theme Engine TemplateWrapper created.');

const files = [
  'app/page.tsx',
  'app/about/page.tsx',
  'app/category/[id]/page.tsx',
  'app/checkout/page.tsx',
  'app/collection/[id]/page.tsx',
  'app/contact/page.tsx',
  'app/order-success/page.tsx',
  'app/order-tracking/page.tsx',
  'app/policies/privacy/page.tsx',
  'app/policies/refund/page.tsx',
  'app/policies/shipping/page.tsx',
  'app/policies/terms/page.tsx',
  'app/product/[id]/page.tsx',
  'app/wishlist/page.tsx'
];

files.forEach(f => {
  const absolutePath = path.join('d:/project/NOVA', f);
  
  // Clean up directory names for Windows compatibility
  const parts = f.split('/');
  const depth = parts.length - 2; // e.g. 'app/page.tsx' -> length 2 - 2 = 0
  
  let relativePrefix = '../';
  for(let i = 0; i < depth; i++) {
    relativePrefix += '../';
  }
  
  const dirName = parts.slice(0, -1).join('/');
  
  let pageName = 'home';
  if (dirName !== 'app') {
    if (dirName.includes('category')) pageName = 'category';
    else if (dirName.includes('collection')) pageName = 'collection';
    else if (dirName.includes('product')) pageName = 'product';
    else if (dirName.includes('checkout')) pageName = 'checkout';
    else if (dirName.includes('contact')) pageName = 'contact';
    else if (dirName.includes('wishlist')) pageName = 'wishlist';
    else if (dirName.includes('privacy')) pageName = 'privacy';
    else if (dirName.includes('refund')) pageName = 'refund';
    else if (dirName.includes('shipping')) pageName = 'shipping';
    else if (dirName.includes('terms')) pageName = 'terms';
    else if (dirName.includes('about')) pageName = 'about';
    else pageName = 'notFound';
  }

  const content = `import React from 'react';
import { TemplateWrapper } from '${relativePrefix}src/theme-engine/core/TemplateWrapper';

export default function Page() {
  return <TemplateWrapper page="${pageName}" />;
}
`;
  
  if (fs.existsSync(absolutePath)) {
    fs.writeFileSync(absolutePath, content);
  } else {
    // some files might use backslashes on windows
    const winPath = absolutePath.replace(/\//g, '\\');
    if (fs.existsSync(winPath)) {
      fs.writeFileSync(winPath, content);
    }
  }
});

console.log('Routes rewritten.');
