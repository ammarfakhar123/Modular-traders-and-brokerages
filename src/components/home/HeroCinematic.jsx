import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function HeroCinematic({ onOpenQuote }) {
  return (
    <section className="px-3 sm:px-6 pt-[96px] sm:pt-[104px] lg:pt-[116px] pb-6 sm:pb-8 max-w-[1440px] mx-auto">
      <div className="relative rounded-2xl sm:rounded-3xl lg:rounded-[2.25rem] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[530px] flex flex-col justify-between text-slate-800 border border-[#D5E5DC] bg-[#FAF8F3] shadow-md md:shadow-[0_20px_50px_rgba(7,43,31,0.08)]">
        {/* Background Rice Field & Port Image */}
        <img
          src="/images/hero-banner.jpg"
          alt="Rice brokerage desk in Karachi coordinating Basmati and non-Basmati shipments from Pakistani rice mills"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Contrast Wash for Clean Readability on Phone & Desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/95 md:via-[#FAF8F3]/92 via-75% md:via-48% to-[#FAF8F3]/75 md:to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

        {/* Main Hero Content (Unified for Phone & Desktop) */}
        <div className="relative z-10 max-w-2xl p-5 sm:p-10 lg:p-11 my-auto space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B] shrink-0" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#072B1F]">
              Modular Traders and Brokerage &bull; Rice Brokers in Pakistan
            </span>
          </div>

          <h1 className="font-sans text-xl xs:text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-normal text-[#072B1F] leading-[1.22]">
            Rice Brokerage in Pakistan: Connecting International Buyers with Established Rice Mills
          </h1>

          <p className="text-xs sm:text-base text-slate-700 max-w-xl font-normal leading-relaxed">
            International buyers sourcing rice from Pakistan may work with a mill, an exporter, or a trading and brokerage desk. Modular Traders and Brokerage is a Karachi-based rice trading and brokerage desk connecting importers, wholesalers, and distributors with established Basmati and non-Basmati rice mills across Pakistan.
          </p>

          {/* Action Buttons (Full-Width on Phone, Inline on Desktop) */}
          <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
            <Link
              to="/products"
              className="w-full sm:w-auto bg-[#072B1F] hover:bg-[#155437] text-white px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
            >
              <span>Explore Rice Varieties</span>
              <ArrowRight className="w-4 h-4 text-[#CFA744]" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white/95 hover:bg-white text-[#072B1F] border border-[#D5E5DC] px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition shadow-2xs text-center"
            >
              Start a Sourcing Enquiry
            </Link>
          </div>

          {/* Trust Indicators (Visible on Phone & Desktop) */}
          <div className="pt-2 flex flex-wrap items-center justify-between sm:justify-start gap-x-5 gap-y-2 text-[11px] sm:text-xs text-[#072B1F] font-semibold border-t border-slate-200/60 sm:border-t-0">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#155437] shrink-0" />
              Karachi Brokerage Desk
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#155437] shrink-0" />
              FOB Karachi, CFR &amp; CIF Coordination
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-[#072B1F] text-[#CFA744] font-bold text-[11px] sm:text-xs border border-[#CFA744]/40 shadow-xs tracking-wide">
              <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#CFA744]" />
              &ldquo;Cultivating Trust&rdquo;
            </span>
          </div>
        </div>

        {/* Bottom Docked Strip: Basmati & Non-Basmati Categories */}
        <div className="relative z-10 bg-[#072B1F]/95 border-t border-[#155437] px-3 sm:px-6 md:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 md:gap-4 text-white">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#CFA744] shrink-0">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-[#CFA744]" />
            <span>RICE SOURCING CATEGORIES:</span>
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-2 md:gap-3 w-full md:w-auto">
            <Link
              to="/products?category=Basmati+Rice"
              className="px-3 sm:px-4 py-2 md:py-1.5 rounded-xl text-xs font-bold bg-[#FAF8F3] hover:bg-white text-[#072B1F] transition-all shadow-xs flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 group text-center"
            >
              <span>Basmati Rice</span>
              <span className="text-[9px] sm:text-[10px] font-mono text-[#8B6508] md:bg-[#FAF0D9] md:px-2 md:py-0.5 rounded-md font-semibold">
                8 Varieties
              </span>
              <ArrowRight className="hidden md:block w-3.5 h-3.5 text-[#072B1F] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/products?category=Non-Basmati+Rice"
              className="px-3 sm:px-4 py-2 md:py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 group text-center"
            >
              <span>Non-Basmati Rice</span>
              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-300 md:bg-white/10 md:px-2 md:py-0.5 rounded-md font-semibold">
                4 Varieties
              </span>
              <ArrowRight className="hidden md:block w-3.5 h-3.5 text-[#CFA744] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/products"
              className="col-span-2 md:col-span-1 text-center md:text-left inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs text-slate-300 hover:text-white transition md:pl-2 font-medium pt-0.5 md:pt-0"
            >
              <span>View All 12 Varieties &rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
