
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export default function HeroCinematic({ onOpenQuote }) {
  return (
    <section className="px-3 sm:px-6 pt-[96px] sm:pt-[104px] lg:pt-[116px] pb-6 sm:pb-8 max-w-[1440px] mx-auto select-none">
      {/* ========================================================
          1. DESKTOP BANNER (IMAGE BANNER)
         ======================================================== */}
      <div className="hidden md:flex relative rounded-3xl sm:rounded-[2.25rem] overflow-hidden min-h-[440px] sm:min-h-[490px] lg:min-h-[520px] flex-col justify-between text-slate-800 border border-[#D5E5DC] bg-[#FAF8F3] shadow-[0_20px_50px_rgba(7,43,31,0.08)]">
        {/* Full-Bleed Rice Crop Field & Harvest Background Image */}
        <img
          src="/images/hero-banner.jpg"
          alt="Pakistan rice exporter loading containers at Karachi port"
          className="absolute inset-0 w-full h-full object-cover object-right sm:object-center pointer-events-none"
        />

        {/* Smooth Left Gradient Wash for 100% Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/92 via-42% to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

        {/* Left Column Text Content (Clean, Balanced, Uncluttered) */}
        <div className="relative z-10 max-w-2xl p-6 sm:p-10 lg:p-11 my-auto space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-[2px] bg-[#B8860B]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
              Pakistan Rice Supplier | Basmati &amp; IRRI-6 | Modular Traders, Karachi
            </span>
          </div>

          <h1 className="font-sans text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-normal text-[#072B1F] leading-[1.22]">
            Pakistan Rice Supplier — Basmati &amp; IRRI-6 Sourced Direct from Punjab and Sindh Mills
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-lg font-normal leading-relaxed">
            Modular Traders and Brokerage is a Karachi-based rice trading desk connecting international importers and distributors with Pakistan&apos;s licensed Basmati and IRRI-6 rice mills. We source directly from Punjab&apos;s Basmati heartland (Gujranwala, Hafizabad, Sheikhupura, Sialkot) and Sindh&apos;s Indus River plains — cutting out middlemen to deliver competitive FOB Karachi and CIF prices on every shipment.
          </p>

          {/* Clean Action Buttons */}
          <div className="pt-1 flex flex-wrap items-center gap-3.5">
            <Link
              to="/products"
              className="bg-[#072B1F] hover:bg-[#155437] text-white px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <span>See our export rice catalog</span>
              <ArrowRight className="w-4 h-4 text-[#CFA744]" />
            </Link>

            <Link
              to="/contact"
              className="bg-white/95 hover:bg-white text-[#072B1F] border border-[#D5E5DC] px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition shadow-2xs text-center"
            >
              Request a Quote
            </Link>
          </div>

          {/* Concise Rice-Focused Trust Line */}
          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#072B1F] font-semibold">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#155437]" />
              Aged Basmati &amp; Long Grain
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#155437]" />
              Direct Mill Sourcing
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#072B1F] text-[#CFA744] font-bold text-xs border border-[#CFA744]/40 shadow-xs tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#CFA744]" />
              &ldquo;Cultivating Trust&rdquo;
            </span>
          </div>
        </div>

        {/* Bottom Docked Strip: Clean Inline 2 Categories (Basmati & Non-Basmati) */}
        <div className="relative z-10 bg-[#072B1F]/95 border-t border-[#155437] px-6 sm:px-8 py-3 flex items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CFA744] shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#CFA744]" />
            <span>EXPORT RICE CATEGORIES:</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/products?category=Basmati+Rice"
              className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#FAF8F3] hover:bg-white text-[#072B1F] transition-all shadow-xs flex items-center gap-2 group cursor-pointer"
            >
              <span>Basmati Rice</span>
              <span className="text-[10px] font-mono text-[#8B6508] bg-[#FAF0D9] px-2 py-0.5 rounded-md font-semibold">
                8 Varieties
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#072B1F] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/products?category=Non-Basmati+Rice"
              className="px-4 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>Non-Basmati Rice</span>
              <span className="text-[10px] font-mono text-emerald-300 bg-white/10 px-2 py-0.5 rounded-md font-semibold">
                4 Varieties
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#CFA744] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/products"
              className="hidden lg:inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition pl-2 font-medium"
            >
              <span>View All 12 Varieties &rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. MOBILE/PHONE BANNER (DEDICATED TAILORED MOBILE LAYOUT)
         ======================================================== */}
      <div className="flex md:hidden relative rounded-2xl overflow-hidden min-h-[460px] flex-col justify-between text-slate-800 border border-[#D5E5DC] bg-[#FAF8F3] shadow-md">
        {/* Background Image with Enhanced Mobile Contrast Wash */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url('/images/hero-banner.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/95 via-75% to-[#FAF8F3]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />

        {/* Mobile Content Column */}
        <div className="relative z-10 p-5 my-auto space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-5 h-[2px] bg-[#B8860B]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#072B1F]">
              Pakistan Rice Supplier | Basmati &amp; IRRI-6 | Modular Traders, Karachi
            </span>
          </div>

          <div className="font-sans text-xl font-extrabold text-[#072B1F] leading-[1.22]">
            Pakistan Rice Supplier — Basmati &amp; IRRI-6 Sourced Direct from Punjab and Sindh Mills
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-normal">
            Modular Traders and Brokerage is a Karachi-based rice trading desk connecting international importers and distributors with Pakistan&apos;s licensed Basmati and IRRI-6 rice mills. We source directly from Punjab&apos;s Basmati heartland (Gujranwala, Hafizabad, Sheikhupura, Sialkot) and Sindh&apos;s Indus River plains — cutting out middlemen to deliver competitive FOB Karachi and CIF prices on every shipment.
          </p>

          {/* Mobile Action Buttons (Full-Width Clean Tap Targets) */}
          <div className="pt-1 flex flex-col gap-2.5 w-full">
            <Link
              to="/products"
              className="w-full bg-[#072B1F] active:bg-[#155437] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs text-center"
            >
              <span>See our export rice catalog</span>
              <ArrowRight className="w-4 h-4 text-[#CFA744]" />
            </Link>

            <Link
              to="/contact"
              className="w-full bg-white active:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider shadow-2xs text-center"
            >
              Request a Quote
            </Link>
          </div>

          {/* Concise Mobile Trust Indicators */}
          <div className="pt-2 flex items-center justify-between text-[11px] text-[#072B1F] font-semibold border-t border-slate-200/60">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#155437]" />
              Direct Mill Sourcing
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#072B1F] text-[#CFA744] font-bold text-[11px] shadow-xs">
              <ShieldCheck className="w-3 h-3 text-[#CFA744]" />
              &ldquo;Cultivating Trust&rdquo;
            </span>
          </div>
        </div>

        {/* Mobile Bottom Strip: Exactly 2 Clean Categories (NO 12-item tall list) */}
        <div className="relative z-10 bg-[#072B1F]/95 border-t border-[#155437] p-3 flex flex-col gap-2 text-white">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#CFA744] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CFA744]" />
            <span>EXPORT RICE CATEGORIES:</span>
          </div>

          <div className="grid grid-cols-2 gap-2 w-full">
            <Link
              to="/products?category=Basmati+Rice"
              className="bg-[#FAF8F3] active:bg-white text-[#072B1F] py-2.5 px-3 rounded-xl text-xs font-bold flex flex-col items-center justify-center text-center shadow-xs"
            >
              <span>Basmati Rice</span>
              <span className="text-[9px] font-mono text-[#8B6508] font-semibold">
                8 Varieties &rarr;
              </span>
            </Link>

            <Link
              to="/products?category=Non-Basmati+Rice"
              className="bg-white/10 active:bg-white/20 text-white border border-white/20 py-2.5 px-3 rounded-xl text-xs font-bold flex flex-col items-center justify-center text-center"
            >
              <span>Non-Basmati</span>
              <span className="text-[9px] font-mono text-emerald-300 font-semibold">
                4 Varieties &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
