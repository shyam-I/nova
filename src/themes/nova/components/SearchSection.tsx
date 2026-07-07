import React from 'react';
import { SearchOverlay } from '../../../shared/Search/SearchOverlay';

export default function SearchSection({ data, config, tokens }: any) {
  // @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet
  return <SearchOverlay variant="nova" config={config} tokens={tokens} data={data} />;
}
