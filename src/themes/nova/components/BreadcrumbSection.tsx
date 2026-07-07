import React from 'react';
import { Header } from '../../../shared/Header/Header';

export default function BreadcrumbSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <Header variant="nova" config={config} tokens={tokens} store={data?.store || {}} />;
}
