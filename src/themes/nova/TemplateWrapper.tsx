import React from 'react';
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
