import React from 'react';
import { Reviews } from '../../../shared/Reviews/Reviews';

export default function ReviewsSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Reviews variant="nova" config={config} tokens={tokens} data={data} />;
}
