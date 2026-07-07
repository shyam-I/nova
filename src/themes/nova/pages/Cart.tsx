import React from 'react';
import HeaderSection from '../components/HeaderSection';
import CartSection from '../components/CartSection';
import FooterSection from '../components/FooterSection';

export default function Cart({ data, config, tokens }: any) {
  return (
    <>
      <HeaderSection data={data} config={config} tokens={tokens} />
      <CartSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
