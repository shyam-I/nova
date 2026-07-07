import { StoreData } from '../interfaces/store';

export const mockStoreData: StoreData = {
  id: 'nova-store-1',
  name: 'Nova',
  tagline: 'Considered goods for modern living.',
  heroImage: '/images/banners/hero-1.jpg',
  contact: {
    address: '108 Pacific Ave, Suite 200, San Francisco, CA',
    email: 'hello@nova.store',
    phone: '+1 (415) 555-0132',
  },
  socialLinks: [
    { platform: 'Instagram', url: '#' },
    { platform: 'Twitter', url: '#' },
    { platform: 'YouTube', url: '#' },
  ],
  seo: {
    metaTitle: 'Nova | Considered goods for modern living',
    metaDescription: 'Premium minimal ecommerce experience. Luxury lifestyle products including headphones, smartphones, furniture, and home goods.',
  },
  categories: [
    { id: 'c1', name: 'Audio', image: '/images/categories/audio.jpg', count: 42 },
    { id: 'c2', name: 'Tech', image: '/images/categories/tech.jpg', count: 28 },
    { id: 'c3', name: 'Accessories', image: '/images/categories/accessories.jpg', count: 36 },
    { id: 'c4', name: 'Furniture', image: '/images/categories/furniture.jpg', count: 54 },
  ],
  collections: [
    {
      id: 'col-new',
      name: 'New Arrivals',
      description: 'The latest premium goods to elevate your everyday.',
      productIds: ['p1', 'p2', 'p3', 'p4'],
    },
    {
      id: 'col-trending',
      name: 'Trending Now',
      description: 'Our most sought-after products this week.',
      productIds: ['p1', 'p3', 'p5', 'p6'],
    }
  ],
  products: [
    {
      id: 'p1',
      name: 'Aurora Wireless Headphones',
      description: 'Mastering-studio precision for your everyday. Forty hours of battery, whisper-quiet ANC, and a warmth you will feel in the first bar.',
      price: 279.00,
      oldPrice: 349.00,
      badge: 'BESTSELLER',
      discount: '-20%',
      rating: 4.8,
      reviews: 1284,
      image: '/images/products/headphone-1.jpg',
      images: ['/images/products/headphone-1.jpg', '/images/products/audio-1.jpg'],
      categoryId: 'c1',
      inStock: true,
      specs: [
        { name: 'Battery Life', value: '40 Hours' },
        { name: 'Connectivity', value: 'Bluetooth 5.2' },
        { name: 'Weight', value: '250g' }
      ],
      customerReviews: [
        { id: 'r1', author: 'Amelia R.', rating: 5, date: 'Oct 12, 2026', content: 'Genuinely the nicest packaging I\'ve unboxed in years. The headphones sound as good as they look — warm, wide, effortless.' }
      ]
    },
    {
      id: 'p2',
      name: 'Meridian Pro Smartphone',
      description: 'The ultimate device for modern living. A stunning edge-to-edge display meets an incredible camera system.',
      price: 899.00,
      oldPrice: 999.00,
      badge: 'NEW',
      discount: '-10%',
      rating: 4.9,
      reviews: 542,
      image: '/images/products/phone-1.jpg',
      images: ['/images/products/phone-1.jpg'],
      categoryId: 'c2',
      inStock: true,
      specs: [
        { name: 'Display', value: '6.7" OLED' },
        { name: 'Storage', value: '256GB' },
        { name: 'Camera', value: '48MP Triple Array' }
      ],
      customerReviews: [
        { id: 'r2', author: 'Priya S.', rating: 4, date: 'Sep 28, 2026', content: 'Great phone, quick delivery, and the trade-in credit was more than I expected. Will absolutely order again.' }
      ]
    },
    {
      id: 'p3',
      name: 'Linden Lounge Chair',
      description: 'A masterpiece of modern seating. Premium leather meets sustainable wood for a chair that gets better with age.',
      price: 1290.00,
      oldPrice: 1490.00,
      badge: 'NEW',
      discount: null,
      rating: 4.9,
      reviews: 187,
      image: '/images/products/furniture-1.jpg',
      images: ['/images/products/furniture-1.jpg', '/images/products/furniture-2.jpg'],
      categoryId: 'c4',
      inStock: true,
      specs: [
        { name: 'Material', value: 'Walnut & Italian Leather' },
        { name: 'Dimensions', value: '34"H x 32"W x 35"D' }
      ],
      customerReviews: [
        { id: 'r3', author: 'Kenji W.', rating: 5, date: 'Nov 02, 2026', content: 'I bought the lounge chair on a whim and it\'s become the most-used piece of furniture in my apartment. Beautifully made.' }
      ]
    },
    {
      id: 'p4',
      name: 'Nocturne Watch Classic',
      description: 'Timeless elegance. The Nocturne Classic is a watch for every occasion, featuring a mechanical movement and sapphire crystal.',
      price: 229.00,
      oldPrice: 280.00,
      badge: 'LIMITED',
      discount: '-21%',
      rating: 4.6,
      reviews: 902,
      image: '/images/products/watch-1.jpg',
      images: ['/images/products/watch-1.jpg'],
      categoryId: 'c3',
      inStock: true,
      specs: [
        { name: 'Movement', value: 'Automatic Mechanical' },
        { name: 'Water Resistance', value: '50m' }
      ],
      customerReviews: []
    },
    {
      id: 'p5',
      name: 'Studio Monitor Speakers',
      description: 'Crystal clear audio for your workspace. These studio monitors deliver flat response and incredible detail.',
      price: 349.00,
      oldPrice: undefined,
      badge: null,
      discount: null,
      rating: 4.7,
      reviews: 324,
      image: '/images/products/audio-2.jpg',
      images: ['/images/products/audio-2.jpg'],
      categoryId: 'c1',
      inStock: true,
      specs: [
        { name: 'Power', value: '100W RMS' },
        { name: 'Frequency', value: '40Hz - 20kHz' }
      ],
      customerReviews: []
    },
    {
      id: 'p6',
      name: 'Essential Running Shoe',
      description: 'Lightweight, breathable, and designed for speed. The Essential shoe is your perfect companion on the track.',
      price: 145.00,
      oldPrice: undefined,
      badge: null,
      discount: null,
      rating: 4.8,
      reviews: 412,
      image: '/images/products/shoe-1.jpg',
      images: ['/images/products/shoe-1.jpg'],
      categoryId: 'c3',
      inStock: true,
      specs: [
        { name: 'Drop', value: '8mm' },
        { name: 'Weight', value: '220g' }
      ],
      customerReviews: []
    }
  ],
  testimonials: [
    {
      id: 't1',
      stars: 5,
      quote: 'Genuinely the nicest packaging I\'ve unboxed in years. The headphones sound as good as they look — warm, wide, effortless.',
      author: 'Amelia Rhodes',
      location: 'Brooklyn, NY',
      product: 'Aurora Wireless Headphones'
    },
    {
      id: 't2',
      stars: 5,
      quote: 'I bought the lounge chair on a whim and it\'s become the most-used piece of furniture in my apartment. Beautifully made.',
      author: 'Kenji Watanabe',
      location: 'Kyoto, JP',
      product: 'Linden Lounge Chair'
    },
    {
      id: 't3',
      stars: 4,
      quote: 'Great phone, quick delivery, and the trade-in credit was more than I expected. Will absolutely order again.',
      author: 'Priya Shah',
      location: 'London, UK',
      product: 'Meridian Pro Smartphone'
    }
  ],
  policies: [
    {
      id: 'pol1',
      title: 'Shipping Policy',
      content: 'We offer free standard shipping on all orders over $100. Expedited shipping is available at checkout. Orders are processed within 1-2 business days.'
    },
    {
      id: 'pol2',
      title: 'Return Policy',
      content: 'If you are not completely satisfied with your purchase, you may return it within 30 days for a full refund. Items must be in original condition.'
    },
    {
      id: 'pol3',
      title: 'Privacy Policy',
      content: 'We value your privacy. We do not sell your personal information to third parties. We use industry standard encryption to protect your payment details.'
    }
  ],
  faqs: [
    {
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-5 business days. International shipping takes 7-14 business days.'
    },
    {
      question: 'Do you offer a warranty?',
      answer: 'Yes, all our electronic products come with a standard 1-year manufacturer warranty.'
    },
    {
      question: 'Can I track my order?',
      answer: 'Once your order ships, you will receive a tracking number via email.'
    }
  ]
};
