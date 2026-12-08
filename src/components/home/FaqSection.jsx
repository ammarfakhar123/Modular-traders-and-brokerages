import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What types of rice does Modular Traders source and supply from Pakistan?',
    a: 'Modular Traders sources and brokers 12 Pakistani rice varieties — 8 Basmati grades (1121, Super Kernel, Super Basmati, PK-385, PK-515, Basmati 1692, Basmati 1718, and Basmati 1509) and 4 non-Basmati long grain varieties (IRRI-6, IRRI-9/C9, PK-386, and KS-282). All varieties are available in White (Raw), Parboiled (Sella), and Steamed forms. Each lot is pre-shipment tested and ships FOB Karachi or CIF to your destination port.',
  },
  {
    q: 'What is the minimum order quantity for Pakistani rice export?',
    a: 'Modular Traders accepts orders from a single 20-foot container (approximately 24-26 metric tonnes for bagged rice). Larger orders of 40-foot containers or multi-container lots are welcomed and may qualify for more competitive FOB pricing.',
  },
  {
    q: 'Which countries does Modular Traders supply rice to?',
    a: 'We supply international buyers in East Africa (Kenya, Tanzania, Mozambique, Somalia), the UAE, Saudi Arabia, the United Kingdom, European Union markets, the Philippines, Malaysia, and Haiti. Our export dispatch is through Karachi Port Trust (KPT) and Port Qasim on both FOB and CIF terms.',
  },
  {
    q: 'What is the difference between IRRI-6 and Basmati rice from Pakistan?',
    a: "IRRI-6 is Pakistan's most exported non-Basmati long grain rice — a sturdy, high-yield variety with a 6.0 mm average grain length, valued for its competitive pricing and transit durability, particularly across African markets. Basmati rice varieties, such as 1121 and Super Kernel, are aromatic long grain rice with finer flavour profiles, longer grains (7.2-8.4 mm), and higher price points, primarily supplying Gulf, UK, and EU retail markets.",
  },
  {
    q: 'How do I get a rice export price quote from Pakistan?',
    a: 'Contact our trade desk at info@modularagro.com or via WhatsApp at +92 3144447656. Provide your required variety, processing form (White/Sella/Steamed), quantity, and destination port — we will respond within 24 hours with a formal FOB or CIF price indication.',
  },
  {
    q: 'Does Modular Traders provide phytosanitary and halal certificates?',
    a: "Yes. Every shipment from Modular Traders includes a Phytosanitary Certificate issued by Pakistan's Department of Plant Protection, a Certificate of Origin from the Trade Development Authority, and a Quality Certificate. Halal certification can be arranged upon buyer request.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq-section" className="py-12 sm:py-20 lg:py-24 bg-white border-b border-[#D5E5DC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-2.5">
            <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
            <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
              Export Trade Desk &bull; Buyer Guide
            </span>
            <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
          </div>

          <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-sans text-sm sm:text-base font-bold text-[#072B1F] leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#155437] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Always rendered in initial HTML for crawlers; toggled visually via CSS */}
                <div
                  className={`px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-[#D5E5DC]/60 ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  <p className="pt-3">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
