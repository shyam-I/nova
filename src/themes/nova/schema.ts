export const schema = {
  hero: {
    title: 'Hero Section',
    fields: [
      { name: 'heading', type: 'text', label: 'Heading' },
      { name: 'subheading', type: 'text', label: 'Subheading' },
      { name: 'image', type: 'image', label: 'Background Image' },
    ],
  },
  products: {
    title: 'Products Section',
    fields: [
      { name: 'title', type: 'text', label: 'Section Title' },
      { name: 'limit', type: 'number', label: 'Products Limit' },
    ],
  },
  categories: {
    title: 'Categories Section',
    fields: [
      { name: 'title', type: 'text', label: 'Section Title' },
      { name: 'style', type: 'select', label: 'Style', options: ['grid', 'slider'] },
    ],
  },
  newsletter: {
    title: 'Newsletter Section',
    fields: [
      { name: 'heading', type: 'text', label: 'Heading' },
      { name: 'placeholder', type: 'text', label: 'Input Placeholder' },
    ],
  },
  footer: {
    title: 'Footer',
    fields: [
      { name: 'showSocial', type: 'boolean', label: 'Show Social Links' },
      { name: 'copyrightText', type: 'text', label: 'Copyright Text' },
    ],
  },
  colors: {
    title: 'Theme Colors',
    fields: [
      { name: 'primary', type: 'color', label: 'Primary Color' },
      { name: 'secondary', type: 'color', label: 'Secondary Color' },
      { name: 'background', type: 'color', label: 'Background Color' },
      { name: 'text', type: 'color', label: 'Text Color' },
    ],
  },
  fonts: {
    title: 'Theme Fonts',
    fields: [
      { name: 'headingFont', type: 'font', label: 'Heading Font' },
      { name: 'bodyFont', type: 'font', label: 'Body Font' },
    ],
  },
};
