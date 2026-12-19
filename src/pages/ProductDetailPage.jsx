import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Package,
  Ship,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Globe2,
  Compass,
  FileText,
  BadgeCheck,
  Wheat,
} from 'lucide-react';
import { useProductBySlug } from '@/repositories/productRepository';
import { siteConfig } from '@/config/site';

const FAQS_1121 = [
  {
    q: 'What is 1121 basmati rice?',
    a: '1121 Basmati Rice (Kainat) is an extra-long grain aromatic Basmati grown in the fertile Himalayan-fed river basins of Punjab and upper Sindh. Each slender grain expands up to 2.5 times its raw length when cooked, without splitting or sticking.',
  },
  {
    q: 'What is the grain length of 1121 basmati rice?',
    a: 'The raw grain averages 8.35 to 8.4 mm. After cooking it elongates to 20 to 22 mm.',
  },
  {
    q: 'What are the 1121 basmati rice specifications?',
    a: 'Average grain length 8.35 to 8.4 mm, moisture maximum 12.5%, broken ratio maximum 1.0% to 2.0%, purity 96% minimum, 100% optical Sortex clean, chalky grains under 2.0%, damaged or discoloured grains under 0.5% and no foreign matter.',
  },
  {
    q: 'Is 1121 basmati rice available as sella and steamed rice?',
    a: 'Yes. It is supplied as White (Raw), Parboiled (Golden and White or Creamy Sella) and Steamed rice.',
  },
  {
    q: 'How is 1121 basmati rice packed for export?',
    a: "In 1 kg, 2 kg, 5 kg and 10 kg retail pouches or non-woven zipper bags, in 20 kg, 25 kg, 40 kg and 50 kg PP or cotton sacks, or in custom private label packaging with the buyer's branding.",
  },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { product, loading } = useProductBySlug(slug);
  const is1121 = product?.slug === '1121-basmati-rice';

  useEffect(() => {
    if (!product) return;
    if (is1121) {
      document.title = '1121 Basmati Rice Price & Specification | Pakistan Export';
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute(
          'content',
          '1121 Basmati rice (Kainat) from Pakistan: 8.35 – 8.4 mm raw grain, 20 – 22 mm cooked. Specification, packaging and FOB or CIF quote.'
        );
      }
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute('href', 'https://www.modularagro.com/products/1121-basmati-rice');
    } else {
      document.title = `${product.name} | Rice Sourcing from Pakistan | Modular Traders`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl && product.shortDescription) descEl.setAttribute('content', product.shortDescription);
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl && product.slug) {
        canonicalEl.setAttribute('href', `https://www.modularagro.com/products/${product.slug}`);
      }
    }
  }, [product, is1121]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] flex items-center justify-center text-[#072B1F] font-mono text-sm">
        Retrieving verified commodity specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-sans text-3xl font-extrabold text-[#072B1F] mb-3">Item Not Found</h2>
        <p className="text-slate-600 mb-6 text-sm max-w-md">
          The requested rice variety or brokerage listing could not be found. Please browse our complete catalog.
        </p>
        <Link
          to="/products"
          className="bg-[#072B1F] text-[#CFA744] hover:text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition"
        >
          View All Products &amp; Services
        </Link>
      </div>
    );
  }

  const quotePath = `/contact?product=${product.slug}`;
  const whatsappUrl = is1121
    ? `https://wa.me/${siteConfig.contact.phones.whatsappClean}?text=Hello%2C%20I%20would%20like%20a%20price%20quote%20for%201121%20Basmati%20rice%20(FOB%20%2F%20CIF)`
    : `https://wa.me/${siteConfig.contact.phones.whatsappClean}?text=${encodeURIComponent(
        `Hello Modular Traders and Brokerage, I would like a price quote for ${product.name} (FOB / CIF).`
      )}`;
  const mainImageAlt = is1121
    ? '1121 Basmati rice from Pakistan: extra-long grain, 8.35 to 8.4 mm average length'
    : product.imageAlt || product.name;

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#FAF8F3] min-h-screen text-slate-800">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-[#D5E5DC] py-3.5 mb-6 sm:mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <Link to="/" className="hover:text-[#072B1F] transition font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#072B1F] transition font-medium">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#072B1F] font-bold truncate max-w-[200px] xs:max-w-xs">{product.name}</span>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1.5 text-[#072B1F] hover:text-[#155437] font-bold text-xs transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Products
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {is1121 && (
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#072B1F] tracking-tight mb-5 sm:mb-6">
            1121 Basmati Rice from Pakistan
          </h1>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Imagery & Core Logistics */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#072B1F] border border-[#D5E5DC] shadow-md">
              <img
                src={product.image}
                alt={mainImageAlt}
                width={800}
                height={597}
                className="w-full h-[260px] xs:h-[320px] sm:h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex flex-wrap gap-2">
                <span className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-sm">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#CFA744] text-[#072B1F] shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono">
                  <span>
                    {product.isService
                      ? 'Brokerage Hub: Karachi'
                      : is1121
                      ? `1121 basmati rice length: ${product.grainLength}`
                      : `Avg Grain: ${product.grainLength}`}
                  </span>
                  <span className="text-[#EADBBD] font-bold">Cultivating Trust</span>
                </div>
              </div>
            </div>

            {/* Origin & Port Details Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#D5E5DC] shadow-sm space-y-3.5 sm:space-y-4">
              <h2 className="font-sans text-sm font-bold text-[#072B1F] uppercase tracking-wider border-b border-[#D5E5DC] pb-3 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#155437]" />
                <span>
                  {is1121
                    ? '1121 Basmati Rice Sourcing & Export Logistics from Pakistan'
                    : 'Trade & Sourcing Logistics'}
                </span>
              </h2>

              <dl className="space-y-3.5 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Sourcing Origin:</dt>
                    <dd>{product.origin}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ship className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Export Dispatch Seaports:</dt>
                    <dd>{product.dispatchPorts}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Commercial Positioning:</dt>
                    <dd>{product.tagline}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Quick Inquiry CTA Widget */}
            <div className="rounded-3xl bg-[#072B1F] p-6 text-white border border-[#155437] shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#CFA744] font-bold">
                <FileText className="w-4 h-4" /> Direct Trade Desk Inquiry
              </div>
              <h2 className="font-sans text-xl font-bold text-white">
                {product.isService
                  ? 'Discuss Sourcing & Brokerage'
                  : is1121
                  ? 'Request 1121 Basmati Rice Price: Commercial Export Quote'
                  : 'Request Commercial Export Quote'}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Connect directly with our Karachi headquarters for customized volume discussions, Incoterms (FOB / CIF), and supplier coordination.
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  to={quotePath}
                  className="w-full bg-[#CFA744] hover:bg-[#b89336] text-[#072B1F] font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 transition"
                >
                  <span>
                    Request a Quote<span className="sr-only"> for {product.name}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#072B1F]" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 py-3 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4 text-[#CFA744]" />
                  <span>
                    Chat With Us on WhatsApp<span className="sr-only"> for {product.name}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Product / Service Profile */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-[#155437] block mb-2">
                {product.category} &bull; Product Dossier
              </span>
              {is1121 ? (
                <h2 className="font-sans text-xl sm:text-3xl font-extrabold text-[#072B1F] mb-3">
                  What Is 1121 Basmati Rice? Extra-Long Grain Kainat Basmati
                </h2>
              ) : (
                <h1 className="font-sans text-2xl sm:text-4xl font-extrabold text-[#072B1F] mb-3">
                  {product.name}
                </h1>
              )}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 font-sans">
                {product.fullDescription}
              </p>

              {/* Tagline highlight */}
              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#EADBBD] text-xs text-[#072B1F] flex items-center gap-3">
                <BadgeCheck className="w-5 h-5 text-[#CFA744] flex-shrink-0" />
                <span className="font-semibold italic">&ldquo;{product.tagline}&rdquo;</span>
              </div>
            </div>

            {/* Available Processing Types */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#D5E5DC]">
                <Wheat className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                  {is1121
                    ? '1121 Basmati Rice Types: White (Raw), Sella and Steamed'
                    : 'Available Processing Types'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                This variety is processed and supplied across three core industrial processing forms to meet specific culinary and commercial requirements:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white text-[#072B1F] border border-slate-200 mb-2">
                      Raw Milled
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {is1121 ? '1121 White (Raw) Basmati Rice' : 'White (Raw)'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Naturally milled, silky polished white rice preserving authentic fragrance and traditional fluffy tenderness.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF] mb-2">
                      Hydro-Cured
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {is1121 ? '1121 Parboiled (Sella) Basmati Rice' : 'Parboiled (Sella)'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Hydro-thermally steam-cured (Golden &amp; White/Creamy Sella) with ultra-hard kernels that resist breakage during heavy cooking.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FAF0D9] text-[#8B6508] border border-[#EADBBD] mb-2">
                      Steam Cured
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {is1121 ? '1121 Steamed Basmati Rice' : 'Steamed'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      High-pressure steam-cured before milling to lock in starch structure and deliver maximum post-cooking length.
                    </p>
                  </div>
                </div>
              </div>

              {is1121 && (
                <p className="text-xs text-slate-600 mt-4">
                  Learn how White, Steam and Sella rice are processed on our{' '}
                  <Link to="/processing" className={linkClass}>
                    processing range page
                  </Link>
                  .
                </p>
              )}
            </div>

            {/* Export Quality Parameters Table */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 sm:mb-4 pb-2.5 sm:pb-3 border-b border-[#D5E5DC]">
                <FileText className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                  {is1121
                    ? '1121 Basmati Rice Specification: Export Quality Parameters & Lab Standards'
                    : 'Export Quality Parameters & Lab Standards'}
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-3 sm:mb-4">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF8F3] border-b border-slate-200 text-[#072B1F]">
                      <th className="py-2.5 px-3.5 font-sans font-bold uppercase tracking-wider text-[10px]">
                        Parameter
                      </th>
                      <th className="py-2.5 px-3.5 font-sans font-bold uppercase tracking-wider text-[10px]">
                        Specification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono">
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Avg. Grain Length</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#072B1F]">
                        {product.grainLength || 'Standard Export'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Moisture Content</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.moisture || 'Max 12.5%'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Broken Ratio</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.brokenRatio || 'Max 2.0%'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Purity &amp; Sortex</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.purity || '95% Min, Sortex'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Crop Year / Harvest</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.cropYear || 'Fresh 2025/26'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Milling Grade</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#155437]">Silky Sortex Clean</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {product.exportQuality && (
                <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <h4 className="text-slate-900 font-bold mb-0.5 sm:mb-1">
                    {is1121 ? '1121 Basmati Rice Quality Tolerances' : 'Quality Tolerances:'}
                  </h4>
                  <span className="text-[11px] sm:text-xs">{product.exportQuality}</span>
                </div>
              )}
            </div>

            {/* Pesticide Wash & Food Safety Assurance Card */}
            <div className="bg-[#EAF5EF] rounded-3xl p-6 sm:p-8 border border-[#BDE3CF] shadow-xs space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#155437]" />
                <h3 className="font-sans text-lg font-bold text-[#072B1F]">
                  {is1121
                    ? 'Pesticide-Washed & Residue-Tested 1121 Basmati Rice'
                    : 'Pesticide-Washed & Residue-Tested Processing'}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {product.pesticideWash ||
                  'All rice consignments undergo high-pressure hygienic water polishing, double-stage optical color sorting, and verified laboratory testing to ensure zero chemical taints and full compliance with international Maximum Residue Limits (MRL) for the European Union, GCC, and US FDA standards.'}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-bold text-[#155437]">
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; 100% Optical Sortex Cleaned
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; EU / GCC / FDA{' '}
                  {is1121 ? (
                    <a
                      href="https://food.ec.europa.eu/plants/pesticides/eu-pesticides-database_en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#B8860B] underline-offset-2 hover:text-[#072B1F]"
                    >
                      MRL
                    </a>
                  ) : (
                    'MRL'
                  )}{' '}
                  Compliant
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; Pre-Shipment Inspection (SGS / Bureau Veritas)
                </span>
              </div>
            </div>

            {/* Key Verified Characteristics */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#D5E5DC]">
                  <ShieldCheck className="w-5 h-5 text-[#155437]" />
                  <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                    {is1121
                      ? '1121 Basmati Rice Key Characteristics (Verified)'
                      : 'Key Characteristics (Verified)'}
                  </h2>
                </div>

                <div className="space-y-3">
                  {(product.characteristics || []).map((char, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#155437] flex-shrink-0 mt-0.5" />
                      <span>{char}</span>
                    </div>
                  ))}
                </div>
              </div>

              {is1121 && (
                <div className="pt-4 border-t border-[#D5E5DC] space-y-1.5">
                  <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                    Suitable Target Buyers &amp; Markets for 1121 Basmati Rice
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    GCC (Saudi Arabia, UAE, Qatar, Kuwait, Oman), United Kingdom, European Union, North America, and Specialty Banqueting.
                  </p>
                </div>
              )}
            </div>

            {/* Packaging & Logistics Configurations */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#D5E5DC]">
                <Package className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                  {product.isService
                    ? 'Trade Coordination Formats'
                    : is1121
                    ? '1121 Basmati Rice Export Packaging Options: 1 kg to 50 kg and Private Label'
                    : 'Export Packaging Options'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {(product.packagingOptions || []).map((pkg, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl border border-[#D5E5DC] bg-[#FAF8F3] flex items-center gap-3 text-xs text-slate-800 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#155437] flex-shrink-0" />
                    <span>{pkg}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#EAF5EF] border border-[#BDE3CF] text-xs text-[#072B1F] flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-[#155437] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold block mb-0.5">
                    {is1121
                      ? '1121 Basmati Rice Export Dispatch from Karachi Port and Port Qasim (FOB / CIF)'
                      : 'International Export Dispatch:'}
                  </h3>
                  <p className="text-slate-700">
                    Shipments coordinated directly from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ) under
                    transparent commercial terms (
                    {is1121 ? (
                      <a
                        href="https://iccwbo.org/business-solutions/incoterms-rules/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        FOB / CIF
                      </a>
                    ) : (
                      'FOB / CIF'
                    )}
                    ) tailored to buyer destinations worldwide.
                  </p>
                </div>
              </div>
            </div>

            {(product.slug === '1121-basmati-rice' || product.slug === 'super-kernel-basmati-rice') && (
              <div className="bg-[#FAF8F3] rounded-3xl p-5 sm:p-6 border border-[#E5D3A8] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-slate-700">
                    <strong className="text-[#072B1F] block mb-0.5">Comparing Flagship Basmati Grades?</strong>
                    <span>Compare raw length, aroma, cooked elongation, forms and export markets in our buyer guide.</span>
                  </div>
                  <Link
                    to="/blog/super-kernel-vs-1121-basmati-rice"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#155437] hover:text-[#072B1F] underline decoration-[#CFA744] underline-offset-4 shrink-0"
                  >
                    <span>Super Kernel vs 1121 Basmati</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B8860B]" />
                  </Link>
                </div>

                {is1121 && (
                  <div className="pt-3 border-t border-[#E5D3A8]/60 text-xs sm:text-sm text-slate-700 space-y-2">
                    <p>
                      New to 1121? Read our full explainer on grain meaning, length and forms:{' '}
                      <Link
                        to="/blog/what-is-1121-basmati-rice"
                        className="font-bold text-[#155437] hover:text-[#072B1F] underline decoration-[#CFA744] underline-offset-4"
                      >
                        What is 1121 Basmati rice?
                      </Link>
                    </p>
                    <p>
                      Also compare{' '}
                      <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
                        Super Kernel Basmati Rice
                      </Link>{' '}
                      and{' '}
                      <Link to="/products/basmati-1509-rice" className={linkClass}>
                        Basmati 1509 Rice
                      </Link>
                      , or see all{' '}
                      <Link to="/products" className={linkClass}>
                        12 rice varieties
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </div>
            )}

            {is1121 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm space-y-5">
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
                  Frequently Asked Questions About 1121 Basmati Rice
                </h2>

                <div className="space-y-4">
                  {FAQS_1121.map((faq) => (
                    <div
                      key={faq.q}
                      className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5"
                    >
                      <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                        {faq.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}

                  <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5">
                    <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                      What is the price of 1121 basmati rice in Pakistan?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      The export price depends on the processing form, packaging, quantity and trade terms (FOB or
                      CIF). Send your requirement through the{' '}
                      <Link to={quotePath} className={linkClass}>
                        quote form
                      </Link>{' '}
                      or{' '}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        WhatsApp
                      </a>{' '}
                      and our trade desk will reply with a quote.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Bottom Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <Link
                to={quotePath}
                className="w-full sm:flex-1 bg-[#072B1F] hover:bg-[#155437] text-[#CFA744] hover:text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 transition"
              >
                <span>
                  Request a Quote<span className="sr-only"> for {product.name}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#CFA744]" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#155437]" />
                <span>
                  Chat on WhatsApp<span className="sr-only"> for {product.name}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
