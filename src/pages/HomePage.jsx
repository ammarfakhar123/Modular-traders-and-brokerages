import React from 'react';
import HeroCinematic from '@/components/home/HeroCinematic';
import IntroSection from '@/components/home/IntroSection';
import CoreValuesSection from '@/components/home/CoreValuesSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import FaqSection from '@/components/home/FaqSection';
import CtaBandSection from '@/components/home/CtaBandSection';
import BrokerageGuideSection from '@/components/home/BrokerageGuideSection';

export default function HomePage({ onOpenQuote, onOpenQuoteWithProduct }) {
  return (
    <main className="w-full">
      {/* 1. Cinematic Animated Hero */}
      <HeroCinematic onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 2. Short Intro & Rice Sourcing Regions */}
      <IntroSection onOpenQuote={onOpenQuote} />

      {/* 3. Core Values */}
      <CoreValuesSection />

      {/* 4. Featured Products Grid */}
      <FeaturedProductsSection onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 5. Frequently Asked Questions */}
      <FaqSection />

      {/* 6. Strong CTA Band */}
      <CtaBandSection onOpenQuote={onOpenQuote} />

      {/* 7. International Buyer Guide (PDF Reference Content) */}
      <BrokerageGuideSection />
    </main>
  );
}
