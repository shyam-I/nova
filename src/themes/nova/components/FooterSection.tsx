import React from 'react';
import { Footer } from '../../../shared/Footer/Footer';

export default function FooterSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Footer variant="nova" config={config} tokens={tokens} store={data?.store || {}} />;
}
