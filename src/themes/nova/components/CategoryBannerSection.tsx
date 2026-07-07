import React from 'react';
import { Hero } from '../../../shared/Hero/Hero';

export default function CategoryBannerSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Hero variant="nova" config={config} tokens={tokens} store={data?.store || {}} />;
}
