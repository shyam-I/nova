export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  badge?: string | null;
  discount?: string | null;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  categoryId: string;
  inStock: boolean;
  specs: ProductSpec[];
  customerReviews: ProductReview[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  productIds: string[];
}

export interface Testimonial {
  id: string;
  stars: number;
  quote: string;
  author: string;
  location: string;
  product: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Policy {
  id: string;
  title: string;
  content: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface StoreData {
  id: string;
  name: string;
  logoUrl?: string;
  heroImage?: string;
  tagline?: string;
  contact: {
    address: string;
    email: string;
    phone: string;
  };
  socialLinks: SocialLink[];
  products: Product[];
  categories: Category[];
  collections: Collection[];
  testimonials: Testimonial[];
  policies: Policy[];
  faqs: FAQ[];
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}
