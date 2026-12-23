import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileText,
  Globe2,
  Info,
  Mail,
  MapPin,
  Package,
  Phone,
  Scale,
  ShieldCheck,
  Ship,
  Users,
} from 'lucide-react';
import { getBlogBySlug, blogPosts } from '@/data/blogs';
import { siteConfig } from '@/config/site';
import ImportGuideArticle from '@/pages/ImportGuideArticle';
import BasmatiComparisonArticle from '@/pages/BasmatiComparisonArticle';
import BasmatiJasmineArticle from '@/pages/BasmatiJasmineArticle';
import TopExportersArticle from '@/pages/TopExportersArticle';
import BasmatiOriginArticle from '@/pages/BasmatiOriginArticle';
import Basmati1121Article from '@/pages/Basmati1121Article';
import SuperKernelPriceArticle from '@/pages/SuperKernelPriceArticle';
import SuperBasmatiComparisonArticle from '@/pages/SuperBasmatiComparisonArticle';
import WhichBasmatiRiceIsBestArticle from '@/pages/WhichBasmatiRiceIsBestArticle';

const tocSections = [
  { id: 'overview', label: 'Overview & Role Distinction' },
  { id: 'broker-role', label: 'What a Brokerage Desk Does' },
  { id: 'why-broker', label: 'Why Work with a Rice Broker' },
  { id: 'sourcing-regions', label: 'Punjab & Sindh Sourcing Regions' },
  { id: 'comparison', label: 'Basmati vs Non-Basmati' },
  { id: 'buyer-checklist', label: '6 Checks Before Hiring a Broker' },
  { id: 'quality-specs', label: 'Written Quality Specifications' },
  { id: 'logistics-incoterms', label: 'Packaging, FOB/CFR/CIF & Docs' },
  { id: 'enquiry-guide', label: 'How Modular Works & Enquiry Guide' },
  { id: 'faqs', label: 'Frequently Asked Questions' },
];

export default function BlogPostPage({ onOpenQuote }) {
  const { slug } = useParams();
  const post = getBlogBySlug(slug) || blogPosts[0];
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!post) return;
    if (post.metaTitle) document.title = post.metaTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && post.metaDescription) descEl.setAttribute('content', post.metaDescription);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl && post.url) canonicalEl.setAttribute('href', `https://www.modularagro.com${post.url}`);
  }, [post]);

  if (post.slug === 'how-to-import-rice-from-pakistan') {
    return <ImportGuideArticle post={post} />;
  }

  if (post.slug === 'super-kernel-vs-1121-basmati-rice') {
    return <BasmatiComparisonArticle post={post} />;
  }

  if (post.slug === 'basmati-vs-jasmine-rice') {
    return <BasmatiJasmineArticle post={post} />;
  }

  if (post.slug === 'top-rice-exporting-countries') {
    return <TopExportersArticle post={post} />;
  }

  if (post.slug === 'is-basmati-rice-indian-or-pakistani') {
    return <BasmatiOriginArticle post={post} />;
  }

  if (post.slug === 'what-is-1121-basmati-rice') {
    return <Basmati1121Article post={post} />;
  }

  if (post.slug === 'super-kernel-basmati-rice-price') {
    return <SuperKernelPriceArticle post={post} />;
  }

  if (post.slug === 'super-basmati-rice-vs-basmati-rice') {
    return <SuperBasmatiComparisonArticle post={post} />;
  }

  if (post.slug === 'which-basmati-rice-is-best') {
    return <WhichBasmatiRiceIsBestArticle post={post} />;
  }

  return (
    <main className="w-full pt-[92px] sm:pt-[108px] pb-16 sm:pb-24 bg-[#FCFBF8] text-slate-800">
      {/* ============================================================
          1. EDITORIAL HERO HEADER
         ============================================================ */}
      <section className="border-b border-[#D5E5DC] bg-[#FAF8F3]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12 space-y-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium"
          >
            <Link to="/" className="hover:text-[#072B1F] transition">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#072B1F] transition">
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#072B1F] font-semibold line-clamp-1">{post.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left: Title & Meta */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744]">
                  {post.series}
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 pl-1">
                  <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="font-sans text-2xl xs:text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.15]">
                {post.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {post.subtitle}
              </p>

              <div className="pt-1 flex items-start gap-2 text-xs text-slate-600">
                <Users className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#072B1F]">Audience:</strong> {post.audience}
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#overview"
                  className="bg-[#072B1F] hover:bg-[#155437] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-xs inline-flex items-center gap-2"
                >
                  <span>Read Buyer Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#CFA744]" />
                </a>
                <Link
                  to="/contact"
                  className="bg-white hover:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition"
                >
                  Start a Sourcing Enquiry
                </Link>
              </div>
            </div>

            {/* Right: Cover Image */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-white shadow-[0_18px_45px_rgba(7,43,31,0.10)] aspect-[16/9]">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. PHONE TABLE OF CONTENTS (Quick Jump Pills)
         ============================================================ */}
      <div className="lg:hidden border-b border-[#D5E5DC] bg-white sticky top-[68px] z-30">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] shrink-0 pr-1">
            Jump to:
          </span>
          {tocSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-3 py-1 rounded-full bg-[#FAF8F3] border border-[#D5E5DC] text-[11px] font-semibold text-[#072B1F] whitespace-nowrap shrink-0 hover:border-[#155437]"
            >
              {sec.label}
            </a>
          ))}
        </div>
      </div>

      {/* ============================================================
          3. MAIN EDITORIAL BODY + DESKTOP STICKY SIDEBAR
         ============================================================ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT/MAIN ARTICLE COLUMN */}
          <article className="lg:col-span-8 space-y-10 sm:space-y-12">
            {/* Overview + 3 Models Strip */}
            <section id="overview" className="scroll-mt-28 space-y-5">
              <div className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                {post.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p>
                  For a full walkthrough of trade terms, inspection, and paperwork, read our step-by-step guide on{' '}
                  <Link
                    to="/blog/how-to-import-rice-from-pakistan"
                    className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
                  >
                    how to import rice from Pakistan
                  </Link>
                  .
                </p>
              </div>

              {/* Visual 3-Model Distinction Card */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] block">
                    01 &bull; Processor
                  </span>
                  <h3 className="font-sans text-sm font-bold text-[#072B1F]">Rice Mill</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Processes, cleans, grades, and packs the physical rice crop.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] block">
                    02 &bull; Seller of Record
                  </span>
                  <h3 className="font-sans text-sm font-bold text-[#072B1F]">Exporter / Seller</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Enters into the sales contract, issues the invoice, and ships goods.
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF5EF]/60 border border-[#155437]/40 p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#155437] block">
                    03 &bull; Coordinator
                  </span>
                  <h3 className="font-sans text-sm font-bold text-[#072B1F]">Brokerage Desk</h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Connects buyers with suitable mills and coordinates enquiries.
                  </p>
                </div>
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* What Does a Rice Brokerage Desk Do? */}
            <section id="broker-role" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#155437] shrink-0" />
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.deskRole.heading}
                </h2>
              </div>

              <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                {post.deskRole.paragraphs[0]}
              </p>

              {/* Highlighted Legal Clarity Callout */}
              <div className="rounded-2xl border-l-4 border-[#B8860B] bg-[#FAF8F3] p-4 sm:p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F]">
                  <Info className="w-4 h-4 text-[#B8860B]" />
                  <span>Important Contractual Distinction</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {post.deskRole.paragraphs[1]}
                </p>
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* Why Work with a Rice Broker in Pakistan? */}
            <section id="why-broker" className="scroll-mt-28 space-y-4">
              <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                {post.whyWorkWithBroker.heading}
              </h2>
              <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                {post.whyWorkWithBroker.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.whyWorkWithBroker.points.map((pt, idx) => (
                  <div
                    key={pt.title}
                    className="bg-white rounded-2xl border border-[#D5E5DC] p-5 space-y-2 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-[#B8860B]">
                        0{idx + 1}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#155437]" />
                    </div>
                    <h3 className="font-sans text-base font-bold text-[#072B1F]">{pt.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.desc}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border border-[#D5E5DC] rounded-xl p-4">
                {post.whyWorkWithBroker.note}
              </p>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* Rice Sourcing Regions in Pakistan */}
            <section id="sourcing-regions" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#155437] shrink-0" />
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.sourcingRegions.heading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {post.sourcingRegions.regions.map((region, idx) => (
                  <div
                    key={region.name}
                    className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
                      idx === 0
                        ? 'bg-[#FAF8F3] border-[#E5D3A8]'
                        : 'bg-[#FAF8F3] border-[#BDE3CF]'
                    }`}
                  >
                    <div className="space-y-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          idx === 0
                            ? 'bg-[#FAF0D9] text-[#8B6508]'
                            : 'bg-[#EAF5EF] text-[#155437]'
                        }`}
                      >
                        {idx === 0 ? 'Basmati Belt' : 'Long-Grain Belt'}
                      </span>
                      <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                        {region.name}
                      </h3>
                      {region.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                    <Link
                      to={region.linkTo}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#155437] hover:text-[#072B1F] transition pt-2 border-t border-slate-200/70"
                    >
                      <span>{region.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B8860B]" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* Basmati vs Non-Basmati Comparison */}
            <section id="comparison" className="scroll-mt-28 space-y-4">
              <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                {post.comparison.heading}
              </h2>
              <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                {post.comparison.intro}
              </p>

              {/* Desktop Table */}
              <div className="hidden sm:block overflow-hidden rounded-2xl border border-[#D5E5DC] bg-white shadow-2xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#072B1F] text-white">
                      <th className="py-3.5 px-5 font-bold w-1/4">Consideration</th>
                      <th className="py-3.5 px-5 font-bold w-[37.5%]">Basmati</th>
                      <th className="py-3.5 px-5 font-bold w-[37.5%]">Non-Basmati</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5E5DC]">
                    {post.comparison.rows.map((row) => (
                      <tr key={row.consideration} className="align-top">
                        <td className="py-4 px-5 font-bold text-[#072B1F] bg-[#FAF8F3]">
                          {row.consideration}
                        </td>
                        <td className="py-4 px-5 text-slate-700 leading-relaxed">{row.basmati}</td>
                        <td className="py-4 px-5 text-slate-700 leading-relaxed">{row.nonBasmati}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Comparison Cards */}
              <div className="grid grid-cols-1 gap-3 sm:hidden">
                {post.comparison.rows.map((row) => (
                  <div
                    key={row.consideration}
                    className="rounded-xl border border-[#D5E5DC] bg-white p-4 space-y-2.5 text-xs"
                  >
                    <div className="font-bold text-[#072B1F] uppercase tracking-wider text-[11px] border-b border-slate-100 pb-1.5">
                      {row.consideration}
                    </div>
                    <div>
                      <span className="font-bold text-[#8B6508] block mb-0.5">Basmati:</span>
                      <span className="text-slate-700 leading-relaxed">{row.basmati}</span>
                    </div>
                    <div>
                      <span className="font-bold text-[#155437] block mb-0.5">Non-Basmati:</span>
                      <span className="text-slate-700 leading-relaxed">{row.nonBasmati}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 bg-[#FAF8F3] border-l-4 border-[#155437] rounded-r-xl p-4 leading-relaxed">
                {post.comparison.note}
              </p>

              <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                Comparing aromatic rice varieties across origins? Read our{' '}
                <Link
                  to="/blog/basmati-vs-jasmine-rice"
                  className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
                >
                  Basmati vs jasmine rice
                </Link>{' '}
                guide, or see where Pakistan ranks among the{' '}
                <Link
                  to="/blog/top-rice-exporting-countries"
                  className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
                >
                  top rice exporting countries
                </Link>
                .
              </p>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* 6-Step Buyer Verification Checklist */}
            <section id="buyer-checklist" className="scroll-mt-28 space-y-5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#155437] shrink-0" />
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.buyerChecks.heading}
                </h2>
              </div>

              <div className="space-y-3.5">
                {post.buyerChecks.items.map((item, idx) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 flex items-start gap-4 shadow-2xs"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#072B1F] text-[#CFA744] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* Quality Specifications */}
            <section id="quality-specs" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="w-5 h-5 text-[#155437] shrink-0" />
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.qualitySpecs.heading}
                </h2>
              </div>

              <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                {post.qualitySpecs.intro}
              </p>

              <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-4">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                  {post.qualitySpecs.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[#D5E5DC] text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong className="text-[#072B1F]">Independent Lab &amp; Inspection Note:</strong>{' '}
                  {post.qualitySpecs.note}
                </div>
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* Processing, Packaging, Incoterms & Documentation */}
            <section id="logistics-incoterms" className="scroll-mt-28 space-y-8">
              {/* Processing & Packaging */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <Package className="w-5 h-5 text-[#155437] shrink-0" />
                  <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                    {post.processingAndShipment.heading}
                  </h2>
                </div>
                {post.processingAndShipment.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                    {p}
                  </p>
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="rounded-xl bg-white border border-[#D5E5DC] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] block mb-1">
                      Processing Forms
                    </span>
                    <p className="text-xs text-slate-700 font-semibold">
                      White (Raw), Parboiled (Sella), Steamed
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#D5E5DC] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] block mb-1">
                      Packaging Options
                    </span>
                    <p className="text-xs text-slate-700 font-semibold">
                      50kg / 25kg PP, 25kg BOPP, 5kg retail &amp; bulk bags
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#D5E5DC] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8860B] block mb-1">
                      Gateways &amp; Units
                    </span>
                    <p className="text-xs text-slate-700 font-semibold">
                      20ft / 40ft containers &amp; bulk via KPT &amp; Port Qasim
                    </p>
                  </div>
                </div>
              </div>

              {/* FOB / CFR / CIF */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-[#155437] shrink-0" />
                  <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                    {post.deliveryBasis.heading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#072B1F]">
                      <Anchor className="w-3.5 h-3.5 text-[#B8860B]" />
                      <span>FOB Karachi</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Seller delivers goods on board the buyer-nominated vessel at the named port of shipment.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#072B1F]">
                      <Ship className="w-3.5 h-3.5 text-[#155437]" />
                      <span>CFR</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Seller pays carriage to the named destination port; risk transfers on board at shipment port.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#072B1F]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#155437]" />
                      <span>CIF</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Includes carriage plus required insurance cover under the applicable Incoterms rule.
                    </p>
                  </div>
                </div>

                {post.deliveryBasis.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                    {p}
                  </p>
                ))}
              </div>

              {/* Export Documentation */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-[#155437] shrink-0" />
                  <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                    {post.exportDocs.heading}
                  </h2>
                </div>
                {post.exportDocs.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                    {p}
                  </p>
                ))}
              </div>
            </section>

            <hr className="border-[#D5E5DC]" />

            {/* How Modular Traders Works & What to Include in an Enquiry */}
            <section id="enquiry-guide" className="scroll-mt-28 space-y-8">
              <div className="space-y-3">
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.howModularWorks.heading}
                </h2>
                {post.howModularWorks.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
                    {p}
                  </p>
                ))}
              </div>

              <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                  {post.enquiryGuide.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {post.enquiryGuide.intro}
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {post.enquiryGuide.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-[#D5E5DC]">
                  {post.enquiryGuide.note}
                </p>
              </div>
            </section>

            {/* Speak with Modular Traders CTA Banner */}
            <section className="rounded-3xl bg-[#072B1F] text-white p-6 sm:p-8 space-y-5 shadow-md border border-[#155437]">
              <div className="space-y-2.5">
                <h2 className="font-sans text-xl sm:text-2xl font-extrabold">
                  {post.speakWithUs.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {post.speakWithUs.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200 bg-white/10 rounded-2xl p-4 border border-white/15">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-[#CFA744] shrink-0" />
                  <span>Website: modularagro.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#CFA744] shrink-0" />
                  <span>Email: {siteConfig.contact.emails.inquiries}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#CFA744] shrink-0" />
                  <span>Phone / WhatsApp: {siteConfig.contact.phones.whatsappDisplay}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#CFA744] shrink-0" />
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#CFA744]">
                {post.speakWithUs.closingPrompt}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="bg-[#CFA744] hover:bg-[#b89336] text-[#072B1F] font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider text-center transition"
                >
                  Go to Contact &amp; Enquiry Desk
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenQuote && onOpenQuote()}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider text-center transition cursor-pointer"
                >
                  Open Quick Enquiry Form
                </button>
              </div>
            </section>

            {/* FAQs */}
            <section id="faqs" className="scroll-mt-28 space-y-4">
              <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {post.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#155437] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <div
                        className={`px-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-[#D5E5DC]/60 ${
                          isOpen ? 'block' : 'hidden'
                        }`}
                      >
                        <p className="pt-3">{item.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom Navigation */}
            <div className="pt-6 border-t border-[#D5E5DC] flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition"
              >
                <ArrowLeft className="w-4 h-4 text-[#B8860B]" />
                <span>Back to All Blogs</span>
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition"
              >
                <span>Explore Rice Varieties</span>
                <ArrowRight className="w-4 h-4 text-[#B8860B]" />
              </Link>
            </div>
          </article>

          {/* RIGHT STICKY DESKTOP SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Table of Contents */}
            <div className="rounded-2xl bg-white border border-[#D5E5DC] p-5 space-y-3 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B] block">
                In This Guide
              </span>
              <nav aria-label="Article table of contents" className="space-y-1.5">
                {tocSections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-[#072B1F] hover:bg-[#FAF8F3] px-2.5 py-1.5 rounded-lg transition"
                  >
                    <span className="font-mono text-[10px] text-[#B8860B] font-bold w-4">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{sec.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Positioning Note */}
            <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F]">
                <ShieldCheck className="w-4 h-4 text-[#155437]" />
                <span>Brokerage Positioning</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Modular Traders is a Karachi-based rice trading and brokerage desk connecting buyers with established mills across Pakistan — not a rice mill or manufacturer.
              </p>
            </div>

            {/* Quick Enquiry Card */}
            <div className="rounded-2xl bg-[#072B1F] text-white p-5 space-y-3 border border-[#155437]">
              <h3 className="font-sans text-base font-bold">
                Ready to Discuss a Rice Requirement?
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Share your variety, processing form, specification, quantity, and destination port with our Karachi brokerage desk.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <Link
                  to="/contact"
                  className="bg-[#CFA744] hover:bg-[#b89336] text-[#072B1F] font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition"
                >
                  Send Sourcing Enquiry
                </Link>
                <Link
                  to="/products"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition"
                >
                  Browse 12 Varieties
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
