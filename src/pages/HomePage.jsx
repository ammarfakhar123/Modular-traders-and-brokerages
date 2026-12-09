import React from 'react';
import HeroCinematic from '@/components/home/HeroCinematic';
import ImportersOverviewSection from '@/components/home/ImportersOverviewSection';
import IntroSection from '@/components/home/IntroSection';
import CoreValuesSection from '@/components/home/CoreValuesSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import HowToBuySection from '@/components/home/HowToBuySection';
import FaqSection from '@/components/home/FaqSection';
import CtaBandSection from '@/components/home/CtaBandSection';
import BlogCarouselSection from '@/components/home/BlogCarouselSection';

export default function HomePage({ onOpenQuote, onOpenQuoteWithProduct }) {
  return (
    <main className="w-full">
      {/* 1. Hero Banner */}
      <HeroCinematic onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 2. Overview for International Importers */}
      <ImportersOverviewSection />

      {/* 3. Sourcing Regions & Map */}
      <IntroSection onOpenQuote={onOpenQuote} />

      {/* 4. Why Buyers Choose Us */}
      <CoreValuesSection />

      {/* 5. Rice Varieties (Basmati & Non-Basmati) */}
      <FeaturedProductsSection onOpenQuote={onOpenQuote} onOpenQuoteWithProduct={onOpenQuoteWithProduct} />

      {/* 6. How to Buy Rice from Pakistan */}
      <HowToBuySection />

      {/* 7. Frequently Asked Questions */}
      <FaqSection />

      {/* 8. Call-to-Action Band */}
      <CtaBandSection onOpenQuote={onOpenQuote} />

      {/* 9. Trade Blog Carousel */}
      <BlogCarouselSection />
    </main>
  );
}
