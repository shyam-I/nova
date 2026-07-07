import React from 'react';
import HeaderSection from '../components/HeaderSection';
import SearchSection from '../components/SearchSection';
import ProductGridSection from '../components/ProductGridSection';
import FooterSection from '../components/FooterSection';

export default function Search({ data, config, tokens }: any) {
  return (
    <>
      <HeaderSection data={data} config={config} tokens={tokens} />
      <SearchSection data={data} config={config} tokens={tokens} />
      <ProductGridSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
