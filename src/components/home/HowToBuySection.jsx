import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const steps = [
  {
    number: '1',
    title: 'Send your requirement',
    desc: 'Rice variety, processing form (White, Sella or Steamed), packaging, quantity and destination port.',
  },
  {
    number: '2',
    title: 'Receive a price indication',
    desc: 'We confirm availability with licensed mills and quote FOB or CIF within one business hour.',
  },
  {
    number: '3',
    title: 'Approve specification and samples',
    desc: 'Grain length, moisture, broken percentage and packing are agreed in the contract.',
  },
  {
    number: '4',
    title: 'Inspection and loading',
    desc: 'Pre-shipment quality check, container loading and export documentation handled end to end.',
  },
  {
    number: '5',
    title: 'Shipment and delivery',
    desc: 'Rice ships to your port with the full document set for smooth customs clearance.',
  },
];

export default function HowToBuySection() {
  const scrollContainerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, clientWidth } = scrollContainerRef.current;
    const index = Math.round(scrollLeft / Math.max(clientWidth * 0.85, 1));
    setActiveIdx(Math.min(Math.max(index, 0), steps.length - 1));
  };

  const scrollToIndex = (idx) => {
    if (!scrollContainerRef.current) return;
    const cardWidth = scrollContainerRef.current.clientWidth * 0.85;
    scrollContainerRef.current.scrollTo({
      left: idx * cardWidth,
      behavior: 'smooth',
    });
    setActiveIdx(idx);
  };

  const scrollStep = (direction) => {
    const nextIdx =
      direction === 'next'
        ? Math.min(activeIdx + 1, steps.length - 1)
        : Math.max(activeIdx - 1, 0);
    scrollToIndex(nextIdx);
  };

  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-white text-slate-800 border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Sourcing Process &bull; 5 Steps
              </span>
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
              How to Buy Rice from Pakistan Through Us
            </h2>
          </div>

          {/* Mobile Carousel Controls Header */}
          <div className="flex md:hidden items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-[11px] font-mono font-bold text-[#155437]">
              Swipe Steps &bull; {activeIdx + 1} of {steps.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollStep('prev')}
                disabled={activeIdx === 0}
                className="w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-40 transition cursor-pointer"
                aria-label="Previous buying step"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollStep('next')}
                disabled={activeIdx === steps.length - 1}
                className="w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-40 transition cursor-pointer"
                aria-label="Next buying step"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 1. MOBILE PHONE CAROUSEL (block md:hidden) */}
        <div className="block md:hidden">
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-4 -mx-4 px-4 scrollbar-none scroll-smooth"
          >
            {steps.map((step) => (
              <div
                key={step.number}
                className="w-[84vw] max-w-[320px] shrink-0 snap-center bg-[#FAF8F3] rounded-2xl p-5 border border-[#D5E5DC] flex flex-col justify-between shadow-xs"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#072B1F] text-[#CFA744] font-mono text-xs font-bold">
                    0{step.number}
                  </span>

                  <div className="font-sans text-base font-bold text-[#072B1F] leading-snug">
                    {step.number}. {step.title}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator for Mobile */}
          <div className="flex items-center justify-center gap-1.5 pt-3">
            {steps.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`transition-all duration-200 rounded-full cursor-pointer ${
                  activeIdx === idx
                    ? 'w-6 h-2 bg-[#072B1F]'
                    : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* 2. LAPTOP / DESKTOP 5-STEP ORDERED LIST GRID (hidden md:grid) */}
        <ol className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 list-none p-0 m-0">
          {steps.map((step) => (
            <li
              key={step.number}
              className="bg-[#FAF8F3] rounded-2xl p-5 sm:p-6 border border-[#D5E5DC] hover:border-[#B8860B]/60 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#072B1F] text-[#CFA744] font-mono text-xs font-bold">
                  0{step.number}
                </span>

                <h3 className="font-sans text-base font-bold text-[#072B1F] leading-snug">
                  {step.number}. {step.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
