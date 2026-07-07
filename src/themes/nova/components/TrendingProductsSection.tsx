import React from 'react';
import { ProductGrid } from '../../../shared/ProductGrid/ProductGrid';

export default function TrendingProductsSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <ProductGrid variant="nova" config={config} tokens={tokens} products={data?.products || []} />;
}
