import React from 'react';
import { ProductDetails } from '../../../shared/ProductDetails/ProductDetails';

export default function ProductInfoSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <ProductDetails variant="nova" config={config} tokens={tokens} data={data} />;
}
