import React from 'react';
import HeroCinematic from '@/components/home/HeroCinematic';
import IntroSection from '@/components/home/IntroSection';
import BrokerageGuideSection from '@/components/home/BrokerageGuideSection';
import CoreValuesSection from '@/components/home/CoreValuesSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import FaqSection from '@/components/home/FaqSection';
import CtaBandSection from '@/components/home/CtaBandSection';

export default function HomePage({ onOpenQuote, onOpenQuoteWithProduct }) {
  return (
    <main className="w-full">
      {/* 1. Unified Hero (Phone & Desktop) */}
      <HeroCinematic onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 2. Rice Sourcing Regions in Pakistan (Punjab & Sindh) */}
      <IntroSection onOpenQuote={onOpenQuote} />

      {/* 3. Featured Rice Varieties */}
      <FeaturedProductsSection onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 4. Rice Brokerage Guide for International Buyers */}
      <BrokerageGuideSection onOpenQuote={onOpenQuote} />

      {/* 5. Brokerage Principles */}
      <CoreValuesSection />

      {/* 6. Frequently Asked Questions */}
      <FaqSection />

      {/* 7. Speak with Modular Traders CTA */}
      <CtaBandSection onOpenQuote={onOpenQuote} />
    </main>
  );
}
