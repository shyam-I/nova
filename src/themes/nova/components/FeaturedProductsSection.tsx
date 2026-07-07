import React from 'react';
import { FeaturedProducts } from '../../../shared/FeaturedProducts/FeaturedProducts';

export default function FeaturedProductsSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <FeaturedProducts variant="nova" config={config} tokens={tokens} products={data?.products || []} />;
}
