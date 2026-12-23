import React from 'react';
import { Link } from 'react-router-dom';

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

const basmatiGradeRows = [
  {
    grade: 'PK-385',
    length: '6.8 – 7.0 mm',
    character: 'Classic Punjab Basmati, firm kernel',
  },
  {
    grade: 'Super Basmati',
    length: '7.0 – 7.2 mm',
    character: 'Traditional aromatic, nutty fragrance, delicate tenderness',
  },
  {
    grade: 'Super Kernel Basmati',
    length: '7.2 – 7.4 mm',
    character: 'Sweet floral aroma, slender needle-shaped kernel',
  },
  {
    grade: '1509 Basmati',
    length: '8.2 – 8.4 mm',
    character: 'Extra-long kernel',
  },
  {
    grade: '1121 Basmati',
    length: '8.35 – 8.4 mm',
    character: 'Extra-long grain, tremendous cooking elongation',
  },
];

const basmatiVsNonBasmatiRows = [
  { variety: 'IRRI-6', type: 'Non-Basmati long grain', length: '6.0 mm' },
  { variety: 'KS-282', type: 'Non-Basmati long grain', length: '6.3 mm' },
  { variety: 'IRRI-9 / C9', type: 'Non-Basmati long grain', length: '6.8 mm' },
  { variety: 'PK-386', type: 'Non-Basmati long grain', length: '6.8 mm' },
  { variety: 'Super Basmati', type: 'Basmati', length: '7.0 – 7.2 mm' },
  { variety: '1121 Basmati', type: 'Basmati', length: '8.35 – 8.4 mm' },
];

export default function SuperBasmatiComparisonArticle({ post }) {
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
            Super Basmati Rice vs Basmati Rice: What Is the Difference?
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Super Basmati rice from Pakistan compared with other Basmati rice"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Answer-first Snippet Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            Super Basmati is not a different kind of rice from Basmati: it is one Basmati variety. Basmati is the
            category, and Super Basmati is a traditional aromatic Basmati from Pakistan, averaging 7.0 to 7.2 mm raw,
            with a natural nutty fragrance and delicate grain tenderness. This guide explains how it compares with
            other Basmati grades and with non-Basmati rice, so you can choose the right one for your market.
          </p>
        </section>

        {/* What Is Super Basmati Rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Is Super Basmati Rice?
          </h2>
          <p>
            Super Basmati Rice is a traditional heritage aromatic Basmati cultivar grown in the Punjab Basmati Bowl of
            Pakistan. It was released in 1996 by the Rice Research Institute, Kala Shah Kaku, and is registered under{' '}
            <a
              href="https://tdap.gov.pk/wp-content/uploads/2024/03/Final-Book-of-sepecification-of-Basmati-Rice.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Pakistan&apos;s Seeds Act 1976
            </a>
            . It is known for its natural nutty fragrance, delicate palate feel, dependable elongation and separate
            grain texture. See the full details on our{' '}
            <Link to="/products/super-basmati-rice" className={linkClass}>
              Super Basmati Rice page
            </Link>
            .
          </p>
        </section>

        {/* Super Basmati vs Basmati Rice: What Is the Difference? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Super Basmati vs Basmati Rice: What Is the Difference?
          </h2>
          <p>
            &quot;Basmati rice&quot; is the whole family of aromatic long-grain rice, and Super Basmati is one member
            of it. The difference between Super Basmati and other Basmati grades is mainly grain length and character,
            as the table shows.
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
                {basmatiGradeRows.map((row) => (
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

          <p>
            Compare each grade on its own page:{' '}
            <Link to="/products/pk-385-basmati-rice" className={linkClass}>
              PK-385 Basmati Rice
            </Link>
            ,{' '}
            <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
              Super Kernel Basmati Rice
            </Link>
            ,{' '}
            <Link to="/products/basmati-1509-rice" className={linkClass}>
              Basmati 1509 Rice
            </Link>{' '}
            and{' '}
            <Link to="/products/1121-basmati-rice" className={linkClass}>
              1121 Basmati Rice
            </Link>
            .
          </p>
        </section>

        {/* Basmati vs Non-Basmati Rice: What Is the Difference? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Basmati vs Non-Basmati Rice: What Is the Difference?
          </h2>
          <p>
            On our own list of 12 Pakistani export varieties, the eight Basmati varieties average 6.8 to 8.4 mm raw,
            while the four non-Basmati long grain varieties average 6.0 to 6.8 mm. Basmati is the aromatic range, and
            the non-Basmati varieties are long grain white rice.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Variety</th>
                  <th className="py-3 px-4 font-bold">Type</th>
                  <th className="py-3 px-4 font-bold">Average raw length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {basmatiVsNonBasmatiRows.map((row) => (
                  <tr key={row.variety} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.variety}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.type}</td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            See all 12 varieties on our{' '}
            <Link to="/products" className={linkClass}>
              rice varieties page
            </Link>
            , including{' '}
            <Link to="/products/irri-6-long-grain-white-rice" className={linkClass}>
              IRRI-6 Long Grain White Rice
            </Link>{' '}
            and the other non-Basmati options.
          </p>
        </section>

        {/* Super Basmati vs Super Kernel vs 1121 Basmati */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Super Basmati vs Super Kernel vs 1121 Basmati
          </h2>
          <p>
            Super Basmati suits buyers who want the traditional nutty fragrance and delicate tenderness. Super Kernel is
            longer at 7.2 to 7.4 mm and is known for its sweet floral aroma. 1121 is the longest at 8.35 to 8.4 mm and
            is chosen for its cooking elongation. Our guide to{' '}
            <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
              Super Kernel vs 1121 Basmati
            </Link>{' '}
            compares the two longer grades in detail, and our guide on{' '}
            <Link to="/blog/which-basmati-rice-is-best" className={linkClass}>
              which Basmati rice is best
            </Link>{' '}
            compares all eight Pakistani Basmati grades side by side.
          </p>
        </section>

        {/* White, Sella or Steamed: Which Super Basmati Form to Pick */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            White, Sella or Steamed: Which Super Basmati Form to Pick
          </h2>
          <p>
            Super Basmati comes in three forms. White (Raw) is naturally milled and silky polished, preserving authentic
            fragrance and traditional fluffy tenderness.{' '}
            <Link to="/processing" className={linkClass}>
              Sella (Parboiled)
            </Link>{' '}
            is hydro-thermally steam-cured, in Golden or White/Creamy colour, with ultra-hard kernels that resist breakage
            during heavy cooking. Steamed is high-pressure steam-cured before milling to lock in the starch structure
            and deliver maximum post-cooking length.
          </p>
        </section>

        {/* Super Basmati Rice Specification at a Glance */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Super Basmati Rice Specification at a Glance
          </h2>
          <p>
            Our Super Basmati Rice has an average grain length of 7.0 to 7.2 mm, moisture of 12.5% maximum, a broken
            ratio of 2.0% maximum and purity of 95% minimum, in a silky Sortex clean milling grade. Chalky grains are
            under 2.5% and damaged grains under 0.5%. It is packed in 5 kg, 10 kg, 20 kg, 25 kg and 50 kg export bags,
            or in custom packaging made to your specifications.
          </p>
        </section>

        {/* How to Buy Super Basmati Rice from Pakistan */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            How to Buy Super Basmati Rice from Pakistan
          </h2>
          <p>
            Modular Traders and Brokerage connects international importers with licensed Basmati mills in Pakistan,
            quoting FOB and CIF from one 20-foot container upward. Send us the form (White, Sella or Steamed), the
            packaging, the quantity, your destination port and your preferred trade terms, and we reply within one
            business hour. To understand what shapes a quote, read{' '}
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
            <span>Request a quote for Super Basmati Rice.</span>
            <Link
              to="/contact?product=super-basmati-rice"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a Quote for Super Basmati Rice
            </Link>
          </p>
        </section>

        {/* FAQs (All 5 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions About Super Basmati Rice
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
