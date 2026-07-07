import React from 'react';
import { CartDrawer } from '../../../shared/Cart/CartDrawer';

export default function CartSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <CartDrawer variant="nova" config={config} tokens={tokens} data={data} />;
}
