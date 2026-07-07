import React from 'react';
import { Categories } from '../../../shared/Categories/Categories';

export default function CategoriesSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Categories variant="nova" config={config} tokens={tokens} data={data} />;
}
