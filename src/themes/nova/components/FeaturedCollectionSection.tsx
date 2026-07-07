import React from 'react';
import { Collections } from '../../../shared/Collections/Collections';

export default function FeaturedCollectionSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Collections variant="nova" config={config} tokens={tokens} products={data?.products || []} />;
}
