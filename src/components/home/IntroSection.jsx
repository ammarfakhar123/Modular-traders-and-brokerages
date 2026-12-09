import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import PakistanRiceMap from './PakistanRiceMap';

export default function IntroSection({ onOpenQuote }) {
  const riceBelts = [
    {
      id: 'punjab-basmati',
      title: 'Punjab: Basmati Rice Belt',
      region: 'Gujranwala, Hafizabad, Sheikhupura & Sialkot',
      desc: "Gujranwala, Hafizabad, Sheikhupura and Sialkot produce Pakistan's aromatic Basmati, including 1121, Super Kernel and Super Basmati. Fertile alluvial soil and Himalayan river water give extra-long, slender grains with natural fragrance that cook up fluffy and separate.",
    },
    {
      id: 'sindh-irri',
      title: 'Sindh: Non-Basmati Rice Belt',
      region: 'Indus River Plains (Larkana, Jacobabad, Dadu & Thatta)',
      desc: "The Indus River plains supply Pakistan's non-Basmati long grain rice, firm-milled and durable on long sea voyages, which makes it a dependable choice for high-volume and price-sensitive import markets.",
    },
    {
      id: 'karachi-milling',
      title: 'Milling & Aging',
      region: 'Verified Milling & Cleaning Partners',
      desc: 'Controlled natural maturation paired with modern optical color sorting and polishing across White (Raw), Parboiled (Sella), and Steamed forms, pre-shipment checked against your contract.',
    },
  ];

  const [activeBeltId, setActiveBeltId] = useState('punjab-basmati');

  return (
    <section id="about-section" className="py-12 sm:py-20 lg:py-24 bg-[#FAF8F3] border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* LEFT COLUMN: Rice Sourcing Regions & All 3 Cards */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Pakistani Rice Heritage &bull; Growing Regions
              </span>
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
              Rice Sourced Directly from Punjab and Sindh Mills
            </h2>

            <p className="text-slate-700 text-xs sm:text-base leading-relaxed max-w-xl font-normal">
              Pakistan&apos;s rice comes from two production belts. We work with established millers in both, which is how we offer buyers the full range of Pakistan rice from premium aromatic Basmati to high-volume non-Basmati staples from one source.
            </p>

            {/* All 3 Region & Milling Cards (Always visible in HTML for SEO & Readers) */}
            <div className="space-y-3">
              {riceBelts.map((belt) => {
                const isActive = activeBeltId === belt.id;
                return (
                  <div
                    key={belt.id}
                    onClick={() => setActiveBeltId(belt.id)}
                    className={`rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white border-[#155437] shadow-xs'
                        : 'bg-white/80 border-[#D5E5DC] hover:border-[#B8860B]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#155437] shrink-0" />
                        <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                          {belt.title}
                        </h3>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-mono text-[#B8860B] font-semibold">
                        {belt.region}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {belt.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/processing"
                className="w-full sm:w-auto text-center justify-center bg-[#072B1F] hover:bg-[#155437] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 shadow-sm"
              >
                <span>View our full processing range</span>
                <ArrowRight className="w-4 h-4 text-[#CFA744]" />
              </Link>

              <button
                type="button"
                onClick={onOpenQuote}
                className="w-full sm:w-auto text-center justify-center bg-white hover:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-2xs cursor-pointer"
              >
                Inquire on Rice Sourcing
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Official Pakistan Rice Map */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PakistanRiceMap activeBeltId={activeBeltId} onSelectBelt={setActiveBeltId} />
          </div>
        </div>
      </div>
    </section>
  );
}
