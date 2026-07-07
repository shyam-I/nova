import React from 'react';
import GallerySection from '../components/GallerySection';
import ProductInfoSection from '../components/ProductInfoSection';
import ReviewsSection from '../components/ReviewsSection';
import RelatedProductsSection from '../components/RelatedProductsSection';
import FooterSection from '../components/FooterSection';

export default function Product({ data, config, tokens }: any) {
  return (
    <>
      <GallerySection data={data} config={config} tokens={tokens} />
      <ProductInfoSection data={data} config={config} tokens={tokens} />
      <ReviewsSection data={data} config={config} tokens={tokens} />
      <RelatedProductsSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
