import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ship } from 'lucide-react';

export default function ImportersOverviewSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-white text-slate-800 border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Copy & Link */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Modular Traders &amp; Brokerage &bull; Karachi, Pakistan
              </span>
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
              Pakistan Rice Brokers and Exporters for International Importers
            </h2>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-normal">
              Importers buying Pakistani rice for the first time face the same problems: too many mills, inconsistent grading, unclear pricing and paperwork that stalls at customs. As Pakistan rice brokers and exporters, we sit between you and the mill. We shortlist licensed suppliers, confirm specifications against your contract, and manage the shipment from mill to loading, working on a transparent commission rather than a hidden margin.
            </p>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-normal">
              We supply buyers across the Middle East, East Africa, Southeast Asia and Europe, from a single 20-foot container up to regular bulk programmes. See where Pakistan stands among the{' '}
              <Link
                to="/blog/top-rice-exporting-countries"
                className="text-[#155437] font-semibold underline decoration-[#CFA744]/60 underline-offset-4 hover:text-[#072B1F]"
              >
                top rice exporting countries
              </Link>
              .
            </p>

            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition"
              >
                <span>About Modular Traders</span>
                <ArrowRight className="w-4 h-4 text-[#B8860B]" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Export & Brokerage Image Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-[0_15px_40px_rgba(7,43,31,0.08)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/importers-brokerage.jpg"
                  alt="Pakistani Basmati and non-Basmati rice samples with grain inspection tools for international buyers"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#072B1F]/25 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="px-4 sm:px-5 py-3 bg-[#FAF8F3] border-t border-[#D5E5DC] flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-[#072B1F]">
                <span className="inline-flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5 text-[#155437] shrink-0" />
                  <span>20-Foot Containers to Bulk Programmes</span>
                </span>
                <span className="font-mono text-[#B8860B] font-bold shrink-0">FOB &bull; CIF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
