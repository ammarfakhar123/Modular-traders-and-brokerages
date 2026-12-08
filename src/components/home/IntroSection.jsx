import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import PakistanRiceMap from './PakistanRiceMap';

export default function IntroSection({ onOpenQuote }) {
  // Pure Pakistani Rice Cultivation Basins & Milling Heritage
  const riceBelts = [
    {
      id: 'punjab-basmati',
      name: 'Punjab: Basmati Sourcing',
      region: 'Gujranwala, Hafizabad, Sheikhupura & Sialkot',
      variety: 'Super Kernel Basmati and other available Basmati grades',
      terroir: 'Punjab is an important sourcing region for aromatic Basmati rice. Modular Traders\' sourcing network focuses on mill connections across these Kalar-belt districts.',
      characteristics: 'For each offer, request the exact variety, grade, origin, processing form, grain measurements, moisture level, broken percentage, and any ageing or crop details required by the contract.',
    },
    {
      id: 'sindh-irri',
      name: 'Sindh: Non-Basmati & Other Options',
      region: 'Indus Basin Rice Belt',
      variety: 'IRRI-6, IRRI-9, PK-348, Sindh Basmati & D-98 (subject to availability)',
      terroir: 'Sindh is an important sourcing region for commercial long-grain rice and regional varieties suited to diverse destination markets.',
      characteristics: 'The suitable variety depends on the destination market, intended use, buyer specification, processing form, broken percentage, and commercial requirements.',
    },
    {
      id: 'karachi-milling',
      name: 'Processing & Pre-Shipment Verification',
      region: 'Karachi Port (KPT) & Port Qasim',
      variety: 'White (Raw), Parboiled (Sella) & Steamed Rice',
      terroir: 'Modular Traders coordinates enquiries with established mills and clarifies whether pre-shipment sampling or independent lab analysis (such as SGS or Cotecna) applies.',
      characteristics: 'Availability, inspection scope, provider, acceptance limits, and costs are confirmed for the specific lot and contract rather than assumed.',
    },
  ];

  const [activeBelt, setActiveBelt] = useState(riceBelts[0]);

  const handleSelectBelt = (beltId) => {
    const found = riceBelts.find((b) => b.id === beltId);
    if (found) setActiveBelt(found);
  };

  return (
    <section id="about-section" className="py-12 sm:py-20 lg:py-24 bg-[#FAF8F3] border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* LEFT COLUMN: Balanced Rice Origin Narrative */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Rice Sourcing Regions in Pakistan
              </span>
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
              Coordinating Sourcing Across <br />
              <span className="text-[#155437]">Punjab and Sindh Mills</span>
            </h2>

            <p className="text-slate-700 text-xs sm:text-base leading-relaxed max-w-xl font-normal">
              Modular Traders and Brokerage connects international buyers with established rice mills across Punjab&apos;s Basmati regions (Gujranwala, Hafizabad, Sheikhupura, Sialkot) and Sindh&apos;s commercial long-grain sourcing belts — confirming specifications against the actual mill and lot being offered.
            </p>

            {/* Interactive Rice Basin Info Card (Clean & Concise) */}
            <div className="bg-white rounded-2xl p-4 xs:p-5 sm:p-6 border border-[#D5E5DC] shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#155437] shrink-0" />
                  <div className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                    {activeBelt.name}
                  </div>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-[#B8860B] font-semibold">
                  {activeBelt.region}
                </span>
              </div>

              <div className="space-y-1.5 sm:space-y-2 text-xs text-slate-700 leading-relaxed">
                <div>
                  <strong className="text-[#072B1F]">Examples to Enquire:</strong> {activeBelt.variety}
                </div>
                <div>
                  <strong className="text-[#072B1F]">Regional Context:</strong> {activeBelt.terroir}
                </div>
                <div>
                  <strong className="text-[#072B1F]">Buyer Checks:</strong> {activeBelt.characteristics}
                </div>
              </div>

              {/* Clean Selector Tabs */}
              <div className="pt-2 flex flex-wrap items-center gap-1.5 xs:gap-2">
                {riceBelts.map((belt) => (
                  <button
                    key={belt.id}
                    onClick={() => setActiveBelt(belt)}
                    className={`px-2.5 xs:px-3 py-1.5 rounded-lg text-[11px] xs:text-xs font-semibold transition cursor-pointer ${
                      activeBelt.id === belt.id
                        ? 'bg-[#072B1F] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {belt.id === 'punjab-basmati' ? 'Punjab Basmati' : belt.id === 'sindh-irri' ? 'Sindh IRRI' : 'Milling & Aging'}
                  </button>
                ))}
              </div>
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
                onClick={onOpenQuote}
                className="w-full sm:w-auto text-center justify-center bg-white hover:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-2xs cursor-pointer"
              >
                Inquire on Rice Sourcing
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Official Pakistan Rice Map */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PakistanRiceMap activeBeltId={activeBelt.id} onSelectBelt={handleSelectBelt} />
          </div>
        </div>
      </div>
    </section>
  );
}
