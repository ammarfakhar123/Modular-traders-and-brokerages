import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What types of rice does Modular Traders supply from Pakistan?',
    a: 'We broker 12 Pakistani rice varieties: 8 Basmati grades (1121, Super Kernel, Super Basmati, PK-385, PK-515, Basmati 1692, 1718 and 1509) and 4 non-Basmati long grain grades (IRRI-6, IRRI-9, PK-386 and KS-282). All are available as White (Raw), Parboiled (Sella) and Steamed rice.',
  },
  {
    q: 'Are you a rice broker or an exporter?',
    a: "Modular Traders and Brokerage is a rice brokerage and export trading firm. We work with Pakistan's licensed rice mills and exporters on your behalf, handling sourcing, price negotiation, quality verification and documentation, and earn a transparent commission rather than a hidden margin.",
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'Orders start from one 20-foot container. We also support repeat and bulk programmes. Tell us your quantity and destination port for availability and loading timelines.',
  },
  {
    q: 'Which countries do you supply rice to?',
    a: 'We serve importers and distributors across the Middle East, East Africa, Southeast Asia and Europe. If your market is not listed, send an inquiry and we will confirm.',
  },
  {
    q: 'What is the difference between Basmati and non-Basmati rice from Pakistan?',
    a: 'Basmati is an aromatic, extra-long slender grain (roughly 6.8 to 8.4 mm raw) that elongates strongly when cooked and sells at a premium. Non-Basmati long grain rice such as IRRI-6 is shorter (around 6.0 to 6.8 mm), firm-milled, durable in transit and priced for volume markets.',
  },
  {
    q: 'How do I get a rice price quote?',
    a: 'Use the quote form or email info@modularagro.com with your variety, processing form, packaging, quantity and destination port. We respond within one business hour with an FOB or CIF indication.',
  },
  {
    q: 'What trade terms do you offer, FOB or CIF?',
    a: 'Both. FOB means you arrange freight and insurance from the Pakistani port of loading. CIF means freight and marine insurance are arranged to your destination port, giving you a landed price.',
  },
  {
    q: 'Do you provide phytosanitary and halal certificates?',
    a: 'Every shipment includes a Phytosanitary Certificate, Certificate of Origin, Quality Certificate, Bill of Lading and Packing List.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq-section" className="py-12 sm:py-20 lg:py-24 bg-[#FAF8F3] border-b border-[#D5E5DC]">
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
            Frequently Asked Questions About Buying Rice from Pakistan
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#D5E5DC] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F] leading-snug m-0">
                    {item.q}
                  </h3>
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
