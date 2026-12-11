import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProducts } from '@/repositories/productRepository';

const PRODUCT_ALT_MAP = {
  '1121-basmati-rice': '1121 Basmati rice from Pakistan, 8.35 mm extra long grain',
  'super-kernel-basmati-rice': 'Super Kernel Basmati rice from Pakistan, 7.2 mm slender aromatic grain',
  'super-basmati-rice': 'Super Basmati rice from Pakistan, 7.0 mm traditional aromatic grain',
  'pk-385-basmati-rice': 'PK-385 Basmati rice from Pakistan, 6.8 mm classic Punjab aromatic grain',
  'pk-515-basmati-rice': 'PK-515 Basmati rice from Pakistan, 7.0 mm high-yield slender grain',
  'basmati-1692-rice': 'Basmati 1692 rice from Pakistan, 7.3 mm extra slender grain',
  'basmati-1718-rice': 'Basmati 1718 rice from Pakistan, 7.3 mm resilient aromatic grain',
  'basmati-1509-rice': 'Basmati 1509 rice from Pakistan, 8.2 mm extra long slender grain',
  'irri-6-long-grain-white-rice': 'IRRI-6 Long Grain White rice from Pakistan, 6.0 mm sturdy commercial grain',
  'irri-9-c9-long-grain-rice': 'IRRI-9 / C9 Long Grain rice from Pakistan, 6.8 mm slender non-Basmati grain',
  'pk-386-long-grain-white-rice': 'PK-386 Long Grain White rice from Pakistan, 6.8 mm tender table grain',
  'ks-282-long-grain-rice': 'KS-282 Long Grain rice from Pakistan, 6.3 mm bold high-recovery grain',
};

function getProductAlt(product) {
  if (product.slug && PRODUCT_ALT_MAP[product.slug]) {
    return PRODUCT_ALT_MAP[product.slug];
  }
  const cleanName = (product.name || 'Pakistani').replace(/\s+Rice$/i, '');
  const length = (product.grainLength || 'long grain').replace(/\s*avg$/i, '').trim();
  return `${cleanName} rice from Pakistan, ${length} export grade`;
}

function ProductGroupBlock({
  heading,
  description,
  items,
  navigate,
  onOpenQuoteWithProduct,
  badgeLabel,
}) {
  const mobileScrollRef = useRef(null);
  const desktopScrollRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  if (!items || items.length === 0) return null;

  const handleMobileScroll = () => {
    if (!mobileScrollRef.current) return;
    const { scrollLeft, clientWidth } = mobileScrollRef.current;
    const idx = Math.round(scrollLeft / Math.max(clientWidth * 0.85, 1));
    setActiveIdx(Math.min(Math.max(idx, 0), items.length - 1));
  };

  const scrollMobileTo = (idx) => {
    if (!mobileScrollRef.current) return;
    const w = mobileScrollRef.current.clientWidth * 0.85;
    mobileScrollRef.current.scrollTo({ left: idx * w, behavior: 'smooth' });
    setActiveIdx(idx);
  };

  const scrollDesktop = (direction) => {
    if (!desktopScrollRef.current) return;
    const step = desktopScrollRef.current.clientWidth * 0.68;
    desktopScrollRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="mb-12 sm:mb-16 last:mb-0">
      {/* Group H3 + Intro */}
      <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-8 space-y-2">
        <h3 className="font-sans text-xl xs:text-2xl sm:text-3xl font-extrabold text-[#072B1F] tracking-[-0.02em]">
          {heading}
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {/* 1. MOBILE PHONE CAROUSEL (block md:hidden) */}
      <div className="block md:hidden mb-6">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-[11px] font-mono font-bold text-[#155437]">
            {badgeLabel} &bull; {activeIdx + 1} of {items.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollMobileTo(Math.max(activeIdx - 1, 0))}
              disabled={activeIdx === 0}
              className="w-8 h-8 rounded-full bg-white border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-30 transition cursor-pointer shadow-2xs"
              aria-label={`Previous ${badgeLabel} product`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileTo(Math.min(activeIdx + 1, items.length - 1))}
              disabled={activeIdx === items.length - 1}
              className="w-8 h-8 rounded-full bg-white border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-30 transition cursor-pointer shadow-2xs"
              aria-label={`Next ${badgeLabel} product`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 scrollbar-none scroll-smooth"
        >
          {items.map((product, idx) => (
            <div
              key={product.id}
              onClick={() => navigate(`/products/${product.slug}`)}
              className="w-[85vw] max-w-[330px] shrink-0 snap-center bg-white rounded-2xl border border-[#D5E5DC] hover:border-[#155437] overflow-hidden shadow-xs hover:shadow-sm flex flex-col justify-between cursor-pointer transition"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={product.image || '/images/products/super-kernel.jpg'}
                    alt={getProductAlt(product)}
                    width={800}
                    height={597}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-xs">
                      {product.category}
                    </span>
                  </div>
                  {product.badge && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744] shadow-xs">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <span className="text-[10px] font-mono text-[#B8860B] font-bold block mb-1">
                    Grain: {product.grainLength}
                  </span>
                  <div className="font-sans text-base font-bold text-[#072B1F] mb-1.5 leading-snug hover:text-[#155437] transition-colors">
                    {product.name}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-2.5 line-clamp-2">
                    {product.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-2.5 text-[9px] font-bold">
                    <span className="px-1.5 py-0.5 rounded bg-[#FAF8F3] text-slate-700 border border-slate-200">
                      White
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF]">
                      Sella
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#FAF0D9] text-[#8B6508] border border-[#EADBBD]">
                      Steamed
                    </span>
                  </div>
                  <div className="space-y-1 pt-2 border-t border-slate-100 text-[11px] text-slate-700">
                    {(product.characteristics || []).slice(0, 2).map((char, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-[#155437] mt-0.5 shrink-0" />
                        <span className="line-clamp-1">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  to={`/products/${product.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs font-bold text-[#072B1F] hover:text-[#155437] flex items-center gap-1 transition"
                >
                  <span>Specifications<span className="sr-only"> for {product.name}</span></span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8860B]" />
                </Link>

                <Link
                  to={`/contact?variety=${product.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-[#072B1F] hover:bg-[#155437] text-white px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Request Quote<span className="sr-only"> for {product.name}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1.5 pt-3">
          {items.map((product, idx) => (
            <button
              key={product.id}
              type="button"
              onClick={() => scrollMobileTo(idx)}
              className={`transition-all duration-200 rounded-full cursor-pointer ${
                activeIdx === idx ? 'w-5 h-1.5 bg-[#072B1F]' : 'w-1.5 h-1.5 bg-slate-300'
              }`}
              aria-label={`Go to ${product.name}`}
            />
          ))}
        </div>
      </div>

      {/* 2. LAPTOP / DESKTOP CAROUSEL WITH SIDE < > BUTTONS (hidden md:block) */}
      <div className="hidden md:block relative">
        {/* Left < Arrow Button */}
        <button
          type="button"
          onClick={() => scrollDesktop('prev')}
          aria-label={`Scroll ${badgeLabel} left`}
          className="absolute -left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#072B1F] text-[#072B1F] hover:text-white border border-[#D5E5DC] shadow-md flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right > Arrow Button */}
        <button
          type="button"
          onClick={() => scrollDesktop('next')}
          aria-label={`Scroll ${badgeLabel} right`}
          className="absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#072B1F] text-[#072B1F] hover:text-white border border-[#D5E5DC] shadow-md flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={desktopScrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 scrollbar-none scroll-smooth"
        >
          {items.map((product, idx) => (
            <div
              key={product.id}
              onClick={() => navigate(`/products/${product.slug}`)}
              className="w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-2xl border border-[#D5E5DC] hover:border-[#155437] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Product Image */}
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={product.image || '/images/products/super-kernel.jpg'}
                    alt={getProductAlt(product)}
                    width={800}
                    height={597}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    fetchPriority={idx < 2 ? 'high' : 'auto'}
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-xs">
                      {product.category}
                    </span>
                  </div>
                  {product.badge && (
                    <div className="absolute top-3.5 right-3.5">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744] shadow-xs">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <span className="text-[11px] font-mono text-[#B8860B] font-bold block mb-1">
                    Grain: {product.grainLength}
                  </span>

                  <div className="font-sans text-xl font-bold text-[#072B1F] mb-2 group-hover:text-[#155437] transition-colors leading-snug">
                    {product.name}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">
                    {product.shortDescription}
                  </p>

                  {/* Processing Types Badge */}
                  <div className="flex flex-wrap gap-1 mb-3 text-[10px] font-bold">
                    <span className="px-2 py-0.5 rounded bg-[#FAF8F3] text-slate-700 border border-slate-200">
                      White
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF]">
                      Sella
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#FAF0D9] text-[#8B6508] border border-[#EADBBD]">
                      Steamed
                    </span>
                  </div>

                  {/* Verified Characteristics List */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    {(product.characteristics || []).slice(0, 3).map((char, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#155437] mt-0.5 shrink-0" />
                        <span className="line-clamp-1">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link
                  to={`/products/${product.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs font-bold text-[#072B1F] group-hover:text-[#155437] flex items-center gap-1 transition"
                >
                  <span>Specifications<span className="sr-only"> for {product.name}</span></span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B8860B]" />
                </Link>

                <Link
                  to={`/contact?variety=${product.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-[#072B1F] hover:bg-[#155437] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Request Quote<span className="sr-only"> for {product.name}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProductsSection({ onOpenQuote, onOpenQuoteWithProduct }) {
  const navigate = useNavigate();
  const { products } = useProducts(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Basmati Rice', 'Non-Basmati Rice'];

  const riceProducts = products.filter((p) => !p.isService);
  const basmatiProducts = riceProducts.filter((p) => p.category === 'Basmati Rice');
  const nonBasmatiProducts = riceProducts.filter((p) => p.category === 'Non-Basmati Rice');

  return (
    <section id="products-section" className="py-12 sm:py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Centered on Phone & Desktop) */}
        <div className="flex flex-col items-center text-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Verified Rice Collection
              </span>
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.15]">
              Basmati and Non-Basmati Rice Varieties from Pakistan
            </h2>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed mt-2.5 sm:mt-3 font-normal mx-auto">
              We supply 12 verified Pakistani rice varieties: 8 aromatic Basmati grades and 4 non-Basmati long grain grades. Each is available as White (Raw), Parboiled (Sella) or Steamed rice, packed to your specification and shipped FOB or CIF to your port.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition shrink-0"
          >
            <span>Explore all 12 rice varieties</span>
            <ArrowRight className="w-4 h-4 text-[#B8860B]" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 sm:mb-10 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition whitespace-nowrap cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#072B1F] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-[#D5E5DC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Basmati Rice Group */}
        {(selectedCategory === 'All' || selectedCategory === 'Basmati Rice') && (
          <ProductGroupBlock
            heading="Basmati Rice Export: 8 Aromatic Grades"
            description="From the 8.35 mm 1121 to Super Kernel, Super Basmati, PK-385, PK-515, 1692, 1718 and 1509, our Basmati range suits retail, food service and restaurant supply chains that value aroma, grain length and cooked elongation."
            items={basmatiProducts}
            navigate={navigate}
            onOpenQuoteWithProduct={onOpenQuoteWithProduct}
            badgeLabel="Basmati"
          />
        )}

        {/* Non-Basmati Rice Group */}
        {(selectedCategory === 'All' || selectedCategory === 'Non-Basmati Rice') && (
          <ProductGroupBlock
            heading="Non-Basmati Rice Export: 4 Long Grain Grades"
            description="IRRI-6, IRRI-9 / C9, PK-386 and KS-282 deliver consistent long grain rice at competitive prices for wholesalers, food importers and bulk buyers."
            items={nonBasmatiProducts}
            navigate={navigate}
            onOpenQuoteWithProduct={onOpenQuoteWithProduct}
            badgeLabel="Non-Basmati"
          />
        )}
      </div>
    </section>
  );
}
