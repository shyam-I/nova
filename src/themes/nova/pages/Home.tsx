import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedCollectionSection from '../components/FeaturedCollectionSection';
import TrendingProductsSection from '../components/TrendingProductsSection';
import NewsletterSection from '../components/NewsletterSection';
import FooterSection from '../components/FooterSection';

export default function Home({ data, config, tokens }: any) {
  return (
    <>
      <HeroSection data={data} config={config} tokens={tokens} />
      <FeaturedCollectionSection data={data} config={config} tokens={tokens} />
      <TrendingProductsSection data={data} config={config} tokens={tokens} />
      <NewsletterSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
