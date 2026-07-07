import React from 'react';
import { Header } from '../../shared/Header/Header';
import { Hero } from '../../shared/Hero/Hero';
import { Categories } from '../../shared/Categories/Categories';
import { Collections } from '../../shared/Collections/Collections';
import { FeaturedProducts } from '../../shared/FeaturedProducts/FeaturedProducts';
import { Reviews } from '../../shared/Reviews/Reviews';
import { Newsletter } from '../../shared/Newsletter/Newsletter';
import { Footer } from '../../shared/Footer/Footer';
import { SectionType } from '../types/theme';

export const SectionRegistry: Record<SectionType, React.ComponentType<any>> = {
  header: Header,
  hero: Hero,
  categories: Categories,
  collections: Collections,
  featuredProducts: FeaturedProducts,
  reviews: Reviews,
  newsletter: Newsletter,
  footer: Footer,
};
