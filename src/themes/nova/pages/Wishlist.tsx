import React from 'react';
import HeaderSection from '../components/HeaderSection';
import ProductGridSection from '../components/ProductGridSection';
import FooterSection from '../components/FooterSection';

export default function Wishlist({ data, config, tokens }: any) {
  return (
    <>
      <HeaderSection data={data} config={config} tokens={tokens} />
      <ProductGridSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
