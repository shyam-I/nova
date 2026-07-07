const fs = require('fs');
const path = require('path');

const novaDir = 'd:/project/NOVA/src/themes/nova';
const pagesDir = path.join(novaDir, 'pages');
const componentsDir = path.join(novaDir, 'components');

// 1. TemplateWrapper.tsx
const templateWrapperContent = `import React from 'react';
import Home from './pages/Home';
import Category from './pages/Category';
import Collection from './pages/Collection';
import Product from './pages/Product';
import Search from './pages/Search';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';
import Shipping from './pages/Shipping';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

interface TemplateWrapperProps {
  page: string;
  data?: any;
  config?: any;
  tokens?: any;
}

export default function TemplateWrapper({
  page,
  data,
  config,
  tokens,
}: TemplateWrapperProps) {
  const pages: Record<string, React.ReactNode> = {
    home: <Home data={data} config={config} tokens={tokens} />,
    category: <Category data={data} config={config} tokens={tokens} />,
    collection: <Collection data={data} config={config} tokens={tokens} />,
    product: <Product data={data} config={config} tokens={tokens} />,
    search: <Search data={data} config={config} tokens={tokens} />,
    cart: <Cart data={data} config={config} tokens={tokens} />,
    checkout: <Checkout data={data} config={config} tokens={tokens} />,
    wishlist: <Wishlist data={data} config={config} tokens={tokens} />,
    about: <About data={data} config={config} tokens={tokens} />,
    contact: <Contact data={data} config={config} tokens={tokens} />,
    privacy: <Privacy data={data} config={config} tokens={tokens} />,
    refund: <Refund data={data} config={config} tokens={tokens} />,
    shipping: <Shipping data={data} config={config} tokens={tokens} />,
    terms: <Terms data={data} config={config} tokens={tokens} />,
    notFound: <NotFound data={data} config={config} tokens={tokens} />
  };

  return <>{pages[page] || pages['notFound']}</>;
}
`;
fs.writeFileSync(path.join(novaDir, 'TemplateWrapper.tsx'), templateWrapperContent);

// 2. Rewrite Pages
const pages = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));
pages.forEach(file => {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace the old signature with the new one
  content = content.replace(/export default function \w+\(props: any\) \{/, (match) => {
    const funcName = match.split(' ')[3].split('(')[0];
    return `export default function ${funcName}({ data, config, tokens }: any) {`;
  });
  
  // Replace <Component /> with <Component data={data} config={config} tokens={tokens} />
  content = content.replace(/<([A-Z]\w+Section) \/>/g, '<$1 data={data} config={config} tokens={tokens} />');
  
  fs.writeFileSync(filePath, content);
});

// 3. Rewrite Components
const components = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx'));
components.forEach(file => {
  const filePath = path.join(componentsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find the shared component being used (e.g., <Hero ...)
  const match = content.match(/<([A-Z]\w+) variant="nova"/);
  let sharedComponent = match ? match[1] : '';

  // Replace signature
  content = content.replace(/export default function \w+\(props: any\) \{/, (match) => {
    const funcName = match.split(' ')[3].split('(')[0];
    return `export default function ${funcName}({ data, config, tokens }: any) {`;
  });

  // Decide what props to pass based on shared component type, 
  // keeping TS happy using ts-ignore because shared components don't accept these yet.
  let specificProps = '';
  if (sharedComponent === 'Hero' || sharedComponent === 'Header' || sharedComponent === 'Footer') {
    specificProps = 'store={data?.store}';
  } else if (sharedComponent === 'ProductGrid' || sharedComponent === 'FeaturedProducts' || sharedComponent === 'Collections') {
    specificProps = 'products={data?.products}';
  } else {
    specificProps = 'data={data}'; // generic fallback
  }

  // Replace JSX
  content = content.replace(
    /<([A-Z]\w+) variant="nova" \{\.\.\.props\} \/>/, 
    (match, compName) => {
      return `// @ts-ignore - The Theme Package provides data props that might not be in the shared component's interface yet\n  return <${compName} variant="nova" config={config} tokens={tokens} ${specificProps} />;`
    }
  );
  
  fs.writeFileSync(filePath, content);
});

console.log('Update complete.');
