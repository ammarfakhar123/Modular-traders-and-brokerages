import React from 'react';
import { Link } from 'react-router-dom';

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function SuperKernelPriceArticle({ post }) {
  return (
    <main className="w-full pt-[92px] sm:pt-[108px] pb-16 sm:pb-24 bg-[#FCFBF8] text-slate-800">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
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

        {/* Header: ONE H1 + Date line + Featured Image */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744]">
              {post.series}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF]">
              {post.category}
            </span>
          </div>

          <h1 className="font-sans text-2xl xs:text-3xl sm:text-4xl lg:text-[2.55rem] font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.15]">
            Super Kernel Basmati Rice Price: What Sets the Export Price
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Super Kernel Basmati rice from Pakistan, packed for export"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Answer-first Snippet Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            There is no single price for Super Kernel Basmati Rice, because the export price depends on the processing
            form, the packaging, the quantity, the specification and the trade terms, FOB or CIF. This guide explains
            each factor, so that when you compare quotes from Pakistan you know you are comparing the same thing.
            Modular Traders and Brokerage works with licensed Basmati mills in Pakistan and quotes FOB and CIF from one
            20-foot container upward.
          </p>
        </section>

        {/* What Is Super Kernel Basmati Rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Is Super Kernel Basmati Rice?
          </h2>
          <p>
            Super Kernel Basmati Rice is a premium aromatic Basmati from Pakistan, grown in the Punjab Kalar Basmati
            Belt and naturally cured and aged to lock in its sweet floral aroma and slender elongation when cooked. The
            uncooked kernel is slender and needle-shaped, averaging 7.2 to 7.4 mm. It is supplied as White (Raw),
            Parboiled (Sella) and Steamed rice. See the full details on our{' '}
            <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
              Super Kernel Basmati Rice page
            </Link>
            .
          </p>
        </section>

        {/* What Decides the Price of Super Kernel Basmati Rice? */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Decides the Price of Super Kernel Basmati Rice?
          </h2>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">Processing form</h3>
            <p>
              The three forms are priced separately. White (Raw) is naturally milled and silky polished. Sella is
              parboiled, in Golden or White/Creamy colour, with ultra-hard kernels that resist breakage. Steamed is
              high-pressure steam-cured before milling for maximum post-cooking length. Tell us which form you need
              before you ask for a price. Learn how each form is made on our{' '}
              <Link to="/processing" className={linkClass}>
                processing range page
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">Packaging</h3>
            <p>
              Super Kernel is packed in 1 kg, 2 kg, 5 kg and 10 kg retail packs, or in 20 kg, 25 kg, 40 kg and 50 kg PP
              or cotton bags. Private label branding with barcoding and multi-lingual prints is also available. A 50 kg
              bag and a 1 kg retail pack are different products to price, so the pack size always needs to be part of
              the request.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">Quantity and container</h3>
            <p>
              Orders start at one 20-foot container. The size of your order and how you plan to ship it affect the
              quote, which is why a quote is only valid for the quantity and date it was given.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">Specification and crop</h3>
            <p>
              The specification you agree changes what you are buying: average grain length of 7.2 to 7.4 mm, moisture
              of 12.0% maximum, broken ratio of 1.5% to 2.0% maximum, purity of 95% minimum and 100% optical Sortex
              clean. The crop can be naturally aged for 12 to 24 months or fresh crop. Two quotes are only comparable if
              they state the same figures.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Trade terms and destination port
            </h3>
            <p>
              Shipments leave from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ). Your destination port and your
              trade terms decide what the quote includes.
            </p>
          </div>
        </section>

        {/* FOB vs CIF */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            FOB vs CIF: Which Price Are You Comparing?
          </h2>
          <p>
            Under FOB (Free On Board), the seller delivers the rice on board the ship at the Pakistani port, and the
            buyer arranges and pays for the sea freight and insurance. Under CIF (Cost, Insurance and Freight), the
            seller pays for the sea freight and insurance up to your destination port. A CIF quote is therefore higher
            than an FOB quote for the same rice, even though the rice and the mill are identical. Always ask for both
            if you are unsure, and check which one a competing offer uses. The{' '}
            <a
              href="https://iccwbo.org/business-solutions/incoterms-rules/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              ICC publishes the official Incoterms rules
            </a>
            .
          </p>
        </section>

        {/* Super Kernel vs 1121 and Super Basmati */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Super Kernel vs 1121 and Super Basmati: Price Is Not the Only Difference
          </h2>
          <p>
            Before you choose on price, check that you are buying the right grain. Super Kernel averages 7.2 to 7.4 mm
            raw and is known for its sweet floral aroma.{' '}
            <Link to="/products/1121-basmati-rice" className={linkClass}>
              1121 Basmati
            </Link>{' '}
            averages 8.35 to 8.4 mm and is chosen for its cooking elongation, and{' '}
            <Link to="/products/super-basmati-rice" className={linkClass}>
              Super Basmati
            </Link>{' '}
            averages 7.0 to 7.2 mm. Our comparison of{' '}
            <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
              Super Kernel vs 1121 Basmati
            </Link>{' '}
            explains which suits which buyer. You can also see all 12 rice varieties on our{' '}
            <Link to="/products" className={linkClass}>
              rice varieties page
            </Link>
            .
          </p>
        </section>

        {/* CTA Section */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            How to Get an Accurate Super Kernel Basmati Rice Price Quote
          </h2>
          <p>
            Send us five things and we can reply with a quote that fits your order: the processing form (White, Sella or
            Steamed), the packaging, the quantity, your destination port and whether you want FOB or CIF. We reply
            within one business hour. If you are new to buying from Pakistan, read our step-by-step{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              guide to importing rice from Pakistan
            </Link>{' '}
            first.
          </p>
          <p className="pt-1">
            <Link
              to="/contact?product=super-kernel-basmati-rice"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a Quote for Super Kernel Basmati Rice
            </Link>
          </p>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions About Super Kernel Basmati Rice Price
          </h2>

          <div className="space-y-4">
            <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 space-y-2">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                What is the price of Super Kernel basmati rice in Pakistan?
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                There is no fixed price. The export price depends on the form, packaging, quantity, specification and
                trade terms (FOB or CIF). Send your requirement through the{' '}
                <Link to="/contact?product=super-kernel-basmati-rice" className={linkClass}>
                  quote form
                </Link>{' '}
                and our trade desk will reply with a quote.
              </p>
            </div>

            {(post.faqs || []).slice(1).map((faq) => (
              <div
                key={faq.q}
                className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 space-y-2"
              >
                <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
