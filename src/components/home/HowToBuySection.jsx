import React from 'react';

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
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-white text-slate-800 border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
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

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 list-none p-0 m-0">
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
