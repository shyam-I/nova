import React from 'react';
import { Newsletter } from '../../../shared/Newsletter/Newsletter';

export default function NewsletterSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Newsletter variant="nova" config={config} tokens={tokens} data={data} />;
}
