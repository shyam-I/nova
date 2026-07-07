'use client'

import React from 'react';
import { useStore } from '../../theme-engine/core/StoreProvider';
import { useTheme } from '../../theme-engine/core/ThemeProvider';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReviewsProps {
  variant?: string;
}

export const Reviews = ({ variant = 'minimal' }: ReviewsProps) => {
  const store = useStore();
  const { config, tokens } = useTheme();

  return (
    <section className={`bg-background ${tokens.spacing.sectionPadding}`}>
      <div className={`${config.layout.maxWidth} mx-auto ${config.layout.containerPadding}`}>
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-6 text-center">Loved by</p>
        <h2 className="text-5xl lg:text-6xl font-serif font-bold mb-16 text-center leading-tight text-foreground" style={{ letterSpacing: '-0.02em' }}>
          A few kind words.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {store.testimonials.map((testimonial, idx) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" strokeWidth={2} />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed text-base">"{testimonial.quote}"</p>
              <div className="pt-6 border-t border-border">
                <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location} · {testimonial.product}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
