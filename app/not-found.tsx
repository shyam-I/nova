'use client'

import React from 'react';
import { SectionRegistry } from '../src/theme-engine/core/SectionRegistry';
import { useTheme } from '../src/theme-engine/core/ThemeProvider';
import Link from 'next/link';

export default function NotFound() {
  const { config, tokens } = useTheme();
  const Header = SectionRegistry.header;
  const Footer = SectionRegistry.footer;

  return (
    <div className="pt-16 min-h-screen flex flex-col">
      <Header variant={config.variants.header} />
      <main className={`flex-1 flex items-center justify-center ${tokens.spacing.sectionPadding}`}>
        <div className="max-w-md text-center">
          <h1 className="text-9xl font-serif font-bold text-foreground mb-4 opacity-10">404</h1>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-6 -mt-16 relative z-10">Page Not Found</h2>
          <p className="text-muted-foreground text-lg mb-8">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <button className="bg-foreground text-background px-8 py-4 rounded-full font-semibold">
              Return Home
            </button>
          </Link>
        </div>
      </main>
      <Footer variant={config.variants.footer} />
    </div>
  );
}
