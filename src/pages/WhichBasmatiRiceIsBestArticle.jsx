import React from 'react';
import { Link } from 'react-router-dom';

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

const gradesComparedRows = [
  {
    grade: 'PK-385',
    length: '6.8 – 7.0 mm',
    character: 'Classic Punjab Basmati, hearty kernel that resists breaking',
  },
  {
    grade: 'Super Basmati',
    length: '7.0 – 7.2 mm',
    character: 'Traditional aromatic, nutty fragrance, delicate tenderness',
  },
  {
    grade: 'PK-515',
    length: '7.0 – 7.2 mm',
    character: 'High kernel clarity',
  },
  {
    grade: 'Super Kernel',
    length: '7.2 – 7.4 mm',
    character: 'Sweet floral aroma, slender needle-shaped kernel',
  },
  {
    grade: 'Basmati 1692',
    length: '7.3 – 7.5 mm',
    character: 'Extra slender grain',
  },
  {
    grade: 'Basmati 1718',
    length: '7.3 – 7.6 mm',
    character: 'Premium aromatic',
  },
  {
    grade: 'Basmati 1509',
    length: '8.2 – 8.4 mm',
    character: 'Extra-long kernel',
  },
  {
    grade: '1121 Basmati',
    length: '8.35 – 8.4 mm',
    character: 'Extra-long grain, tremendous cooking elongation',
  },
];

const specificationRows = [
  {
    grade: 'PK-385',
    length: '6.8 – 7.0 mm',
    moisture: 'Max 12.5%',
    broken: 'Max 2.0%',
    purity: '95% minimum',
  },
  {
    grade: 'Super Basmati',
    length: '7.0 – 7.2 mm',
    moisture: 'Max 12.5%',
    broken: 'Max 2.0%',
    purity: '95% minimum',
  },
  {
    grade: 'Super Kernel',
    length: '7.2 – 7.4 mm',
    moisture: 'Max 12.0%',
    broken: 'Max 1.5% – 2.0%',
    purity: '95% minimum, 100% optical Sortex clean',
  },
  {
    grade: '1121 Basmati',
    length: '8.35 – 8.4 mm',
    moisture: 'Max 12.5%',
    broken: 'Max 1.0% – 2.0%',
    purity: '96% minimum, 100% optical Sortex clean',
  },
];

export default function WhichBasmatiRiceIsBestArticle({ post }) {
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
            Which Basmati Rice Is Best? Pakistani Grades Compared
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Pakistani Basmati rice grades compared: PK-385, Super Basmati, Super Kernel and 1121"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Answer-first Snippet Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            There is no single best Basmati rice, because the right grade depends on how you will use it. Choose a
            hearty, cost-effective grade such as PK-385 for heavy cooking and bulk catering, an aromatic grade such as
            Super Basmati or Super Kernel when fragrance matters, and an extra-long grade such as 1121 or 1509 when
            grain length and cooked elongation matter most. This guide compares the Pakistani Basmati grades we work
            with, using the same specification figures we quote to buyers.
          </p>
        </section>

        {/* Pakistani Basmati Grades Compared */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Pakistani Basmati Grades Compared
          </h2>
          <p>
            Pakistan{' '}
            <a
              href="https://tdap.gov.pk/wp-content/uploads/2024/03/Final-Book-of-sepecification-of-Basmati-Rice.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              registers its Basmati varieties officially
            </a>
            , and the grades below are the eight Basmati varieties on our export list. They differ mainly in grain
            length and character.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Grade</th>
                  <th className="py-3 px-4 font-bold">Average raw length</th>
                  <th className="py-3 px-4 font-bold">Character</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {gradesComparedRows.map((row) => (
                  <tr key={row.grade} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.grade}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.length}</td>
                    <td className="py-3 px-4 text-slate-700">{row.character}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Which Basmati Rice Is Best for Your Use? */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Which Basmati Rice Is Best for Your Use?
          </h2>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Best for heavy cooking and catering: PK-385
            </h3>
            <p>
              PK-385 has a hearty grain body that maintains its structure under heavy steam cooking and resists breaking
              during prolonged cooking, which is why restaurant chains, caterers and bulk retail packers favor it. It is
              also described as cost-effective premium aromatic sourcing. See{' '}
              <Link to="/products/pk-385-basmati-rice" className={linkClass}>
                PK-385 Basmati Rice
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Best for aroma and tenderness: Super Basmati and Super Kernel
            </h3>
            <p>
              Super Basmati is a traditional aromatic with a natural nutty fragrance and delicate grain tenderness. Super
              Kernel is longer, at 7.2 to 7.4 mm, naturally aged and known for its sweet floral aroma and slender
              elongation. See{' '}
              <Link to="/products/super-basmati-rice" className={linkClass}>
                Super Basmati Rice
              </Link>{' '}
              and{' '}
              <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
                Super Kernel Basmati Rice
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Best for extra-long grain: 1121 and 1509
            </h3>
            <p>
              1121 averages 8.35 to 8.4 mm raw and elongates to 20 to 22 mm when cooked, and 1509 averages 8.2 to 8.4 mm
              with an extra-long kernel. Choose these when grain length is the selling point. See{' '}
              <Link to="/products/1121-basmati-rice" className={linkClass}>
                1121 Basmati Rice
              </Link>{' '}
              and{' '}
              <Link to="/products/basmati-1509-rice" className={linkClass}>
                Basmati 1509 Rice
              </Link>
              , or read how Super Kernel compares with 1121 in our{' '}
              <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
                Super Kernel vs 1121 Basmati
              </Link>{' '}
              guide.
            </p>
            <p>
              A longer grain is not automatically a better grain. Each grade is chosen for a different reason: PK-385
              for resilience, Super Basmati and Super Kernel for aroma and tenderness, and 1121 for elongation.
            </p>
          </div>
        </section>

        {/* Choose the Right Form: White, Sella or Steamed */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Choose the Right Form: White, Sella or Steamed
          </h2>
          <p>
            Every grade comes in three forms. White (Raw) is naturally milled and silky polished, preserving authentic
            fragrance and traditional fluffy tenderness.{' '}
            <Link to="/processing" className={linkClass}>
              Sella (Parboiled)
            </Link>{' '}
            is hydro-thermally steam-cured, in Golden or White/Creamy colour, with ultra-hard kernels that resist
            breakage during heavy cooking. Steamed is high-pressure steam-cured before milling to lock in the starch
            structure and deliver maximum post-cooking length. For heavy cooking, Sella is the natural pairing with a
            resilient grade such as PK-385.
          </p>
        </section>

        {/* Compare the Specification, Not Just the Name */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Compare the Specification, Not Just the Name
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Grade</th>
                  <th className="py-3 px-4 font-bold">Avg. raw length</th>
                  <th className="py-3 px-4 font-bold">Moisture</th>
                  <th className="py-3 px-4 font-bold">Broken ratio</th>
                  <th className="py-3 px-4 font-bold">Purity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {specificationRows.map((row) => (
                  <tr key={row.grade} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.grade}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.length}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.moisture}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.broken}</td>
                    <td className="py-3 px-4 text-slate-700">{row.purity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Two quotes are only comparable if they state the same figures, so always ask for the average grain length,
            moisture, broken ratio, purity and crop year. The crop can be fresh or naturally aged, and Super Kernel is
            naturally aged for 12 to 24 months.
          </p>
        </section>

        {/* How to Buy Basmati Rice from Pakistan */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            How to Buy Basmati Rice from Pakistan
          </h2>
          <p>
            Modular Traders and Brokerage connects international importers with licensed Basmati mills in Pakistan,
            quoting FOB and CIF from one 20-foot container upward. Send us the grade, the form (White, Sella or
            Steamed), the packaging, the quantity and your destination port, and we reply within one business hour. To
            understand what shapes a quote, read{' '}
            <Link to="/blog/super-kernel-basmati-rice-price" className={linkClass}>
              what sets the export price
            </Link>
            , and for the full process read our step-by-step{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              guide to importing rice from Pakistan
            </Link>
            .
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-3">
            <span>Request a quote for Basmati rice from Pakistan.</span>
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a Quote
            </Link>
            <Link to="/products" className={linkClass}>
              Browse all 12 varieties
            </Link>
          </p>
        </section>

        {/* FAQs (All 6 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: Which Basmati Rice Is Best?
          </h2>

          <div className="space-y-4">
            {(post.faqs || []).map((faq) => (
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
