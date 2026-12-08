import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is the difference between a rice supplier and a rice broker?',
    a: "A rice supplier or seller offers goods for sale and may be a mill, exporter or trading company. A rice broker connects buyers and sellers and may coordinate sourcing and trade communication. The legal seller and broker's role should be clear in the contract.",
  },
  {
    q: 'Does Modular Traders own a rice mill?',
    a: 'Modular Traders describes itself as a Karachi-based trading and brokerage desk that connects buyers with established mills. It should not be represented as a rice manufacturer or mill.',
  },
  {
    q: 'Which rice varieties can buyers enquire about through Modular Traders?',
    a: 'The stated portfolio includes Super Kernel Basmati, IRRI-6, IRRI-9, PK-348, Sindh Basmati / D-98, Parboiled (Sella) and custom sourcing enquiries, subject to confirmation of availability and specifications.',
  },
  {
    q: 'Can Modular Traders coordinate FOB Karachi or CIF quotations?',
    a: 'The business information describes FOB Karachi and CFR/CIF quotation coordination. The applicable named port, included costs, insurance, freight and contractual seller must be confirmed for each enquiry.',
  },
  {
    q: 'What should an international buyer send in an enquiry?',
    a: 'Share the required variety, processing form, quality specification, quantity, packaging, destination port, shipment window and preferred delivery basis. These details help the desk coordinate a relevant sourcing enquiry.',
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
              Rice Brokerage Desk &bull; Buyer FAQ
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
