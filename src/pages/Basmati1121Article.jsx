import React from 'react';
import { Link } from 'react-router-dom';

const lengthRows = [
  { measure: 'Raw grain length', detail: '8.35 – 8.4 mm average' },
  { measure: 'Cooked grain length', detail: '20 – 22 mm' },
  { measure: 'Grain character', detail: 'Extra-long, slender, separate grains' },
  { measure: 'Fragrance', detail: 'Delicate' },
  { measure: 'Cooked result', detail: 'Tremendous post-cooking elongation' },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function Basmati1121Article({ post }) {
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
            What Is 1121 Basmati Rice? Meaning, Length &amp; Types
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="What is 1121 Basmati rice: raw and cooked grains"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Answer-first Snippet Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            1121 Basmati is an extra-long grain Basmati rice, known for growing to more than double its length when
            cooked. The raw grain of our Pakistani 1121 averages 8.35 to 8.4 mm and cooks to 20 to 22 mm, slender and
            separate, with a delicate fragrance. It is one of the most requested Basmati grades among importers, and it
            is the grade this guide explains: what the name means, how long the grain is, which forms it comes in and
            what to specify when you order.
          </p>
        </section>

        {/* What Is 1121 Basmati Rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Is 1121 Basmati Rice?
          </h2>
          <p>
            1121 Basmati rice is an extra-long grain Basmati variety. It was developed by the{' '}
            <a
              href="https://link.springer.com/doi/10.1186/s12284-018-0213-6"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Indian Agricultural Research Institute
            </a>{' '}
            in the 1990s and released for cultivation in 2003, and it is now also grown and exported by Pakistan, where
            it is often sold as Kainat 1121. Its main qualities are extra-long slender grains, a pleasant aroma and
            very high cooked kernel elongation.
          </p>
          <p>
            For how the origin of Basmati is viewed on each side, read our neutral guide on{' '}
            <Link to="/blog/is-basmati-rice-indian-or-pakistani" className={linkClass}>
              whether Basmati rice is Indian or Pakistani
            </Link>
            .
          </p>
        </section>

        {/* What Does 1121 Mean */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Does 1121 Mean in Basmati Rice?
          </h2>
          <p>
            The number is the name of the variety. It started as a breeding line at the research institute and kept its
            number. It is not a measurement in millimetres and it is not a quality grade, so &ldquo;1121&rdquo; does not
            tell you the length, the age or the purity of a lot. Those come from the specification you agree with the
            seller.
          </p>
        </section>

        {/* Length Table */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            1121 Basmati Rice Length: Raw and Cooked
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[460px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Measure</th>
                  <th className="py-3 px-4 font-bold">1121 Basmati from Pakistan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {lengthRows.map((row) => (
                  <tr key={row.measure} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.measure}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The grain stretches lengthwise when cooked and swells very little sideways, which is why 1121 stays slender
            and does not turn sticky. This is the main reason importers pick it when grain length is the selling point.
          </p>
        </section>

        {/* Forms and Types */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            1121 Long Grain Basmati: Forms and Types
          </h2>
          <p>1121 is available in three forms, and the form changes how the rice looks and cooks.</p>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              1121 White (Raw) Basmati Rice
            </h3>
            <p>
              Milled and polished without parboiling. This is the standard choice for everyday cooking and retail.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              1121 Sella (Parboiled) Basmati Rice
            </h3>
            <p>
              Parboiled before milling, with a golden or creamy colour. Sella gives firmer grains and less breakage when
              cooked.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              1121 Steamed Basmati Rice
            </h3>
            <p>Steam-treated for a whiter, more uniform grain, which suits premium presentation.</p>
          </div>

          <p>
            See the full specification and packaging on our{' '}
            <Link to="/products/1121-basmati-rice" className={linkClass}>
              1121 Basmati rice page
            </Link>
            .
          </p>
        </section>

        {/* Who Buys 1121 */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Who Buys 1121 Basmati Rice?
          </h2>
          <p>
            Buyers we typically supply with 1121 are in the GCC (Saudi Arabia, UAE, Qatar, Kuwait and Oman), the United
            Kingdom, the European Union and North America, as well as specialty banqueting.
          </p>
        </section>

        {/* 1121 vs Other Basmati Grades */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            1121 vs Other Basmati Grades
          </h2>
          <p>
            If you are comparing 1121 with a more aromatic, shorter-grain option,{' '}
            <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
              Super Kernel Basmati
            </Link>
            , see our comparison of{' '}
            <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
              Super Kernel vs 1121 Basmati
            </Link>
            . For the full list, including{' '}
            <Link to="/products/basmati-1509-rice" className={linkClass}>
              1509
            </Link>{' '}
            at 8.2 to 8.4 mm, see all 12 varieties on our{' '}
            <Link to="/products" className={linkClass}>
              rice varieties page
            </Link>
            .
          </p>
        </section>

        {/* Price Factors */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What Decides the Price of 1121 Basmati Rice?
          </h2>
          <p>
            There is no single price for 1121, because it depends on the form (White, Sella or Steamed), the
            packaging, the quantity, the destination port and the trade terms, FOB or CIF. Prices move with the crop and
            the market, so a quote is only reliable for the lot and the date it was given. Modular Traders and
            Brokerage works with licensed rice mills and exporters in Pakistan and quotes FOB and CIF from one 20-foot
            container upward.
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              to="/contact?product=1121-basmati-rice"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a quote
            </Link>
            <span>for 1121 Basmati rice.</span>
          </p>
        </section>

        {/* What to Specify */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What to Specify When You Order 1121 Basmati
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Crop year</li>
            <li>Processing form: White, Sella or Steamed</li>
            <li>Average grain length, broken percentage, purity and moisture</li>
            <li>Packaging: bag size or bulk</li>
            <li>Quantity and destination port</li>
            <li>Trade terms: FOB or CIF</li>
          </ul>
          <p>
            For the full buying process, from trade terms to export documents, read our{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              step-by-step guide to importing rice from Pakistan
            </Link>
            .
          </p>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: 1121 Basmati Rice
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
