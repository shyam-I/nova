import React from 'react';
import HeaderSection from '../components/HeaderSection';
import HeroSection from '../components/HeroSection';
import FooterSection from '../components/FooterSection';

export default function About({ data, config, tokens }: any) {
  return (
    <>
      <HeaderSection data={data} config={config} tokens={tokens} />
      <HeroSection data={data} config={config} tokens={tokens} />
      <FooterSection data={data} config={config} tokens={tokens} />
    </>
  );
}
