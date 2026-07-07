import React from 'react';
import HeaderSection from '../components/HeaderSection';
import BreadcrumbSection from '../components/BreadcrumbSection';
import FeaturedCollectionSection from '../components/FeaturedCollectionSection';
import ProductGridSection from '../components/ProductGridSection';
import FooterSection from '../components/FooterSection';

export default function Collection({ data, config, tokens }: any) {
  return (
    <>
      <HeaderSection data={data} config={config} tokens={tokens} />
      <BreadcrumbSection data={data} config={config} tokens={tokens} />
      <FeaturedCollectionSection data={data} config={config} tokens={tokens} />
      <ProductGridSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
