import React from 'react';
import { Link } from 'react-router-dom';

const atAGlanceRows = [
  {
    feature: 'Raw grain length',
    v1121: '8.35 – 8.4 mm average',
    superKernel: '7.2 – 7.4 mm average',
  },
  {
    feature: 'Character',
    v1121: 'World-renowned extra-long grain with slender, separate grains',
    superKernel: 'Naturally aged, extra-long slender grain with a needle-shaped uncooked kernel',
  },
  {
    feature: 'Aroma',
    v1121: 'Delicate fragrance',
    superKernel: 'Signature sweet floral aroma',
  },
  {
    feature: 'Cooked result',
    v1121: 'Tremendous post-cooking elongation, reaching 20 – 22 mm',
    superKernel: 'Fluffy texture',
  },
  {
    feature: 'Forms',
    v1121: 'White (Raw), Parboiled (Golden and Creamy Sella), Steamed',
    superKernel: 'White (Raw), Parboiled (Sella), Steamed',
  },
  {
    feature: 'Typical markets',
    v1121: 'GCC (Saudi Arabia, UAE, Qatar, Kuwait, Oman), United Kingdom, European Union, North America, specialty banqueting',
    superKernel: 'Middle East, United Kingdom, European Union, Australia, North America, gourmet foodservice',
  },
];

const otherBasmatiGrades = [
  {
    grade: 'Super Basmati',
    length: '7.0 – 7.2 mm',
    character: 'Traditional aromatic, nutty scent',
  },
  {
    grade: 'PK-385',
    length: '6.8 – 7.0 mm',
    character: 'Classic Punjab Basmati, firm kernel',
  },
  {
    grade: 'PK-515',
    length: '7.0 – 7.2 mm',
    character: 'High-yield, high kernel clarity',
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
    character: 'Extra-long kernel, economical sourcing terms',
  },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function BasmatiComparisonArticle({ post }) {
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
            Super Kernel vs 1121 Basmati: Which Grade Should You Buy?
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Super Kernel and 1121 Basmati rice from Pakistan compared"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Snippet Target Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            1121 Basmati and Super Kernel Basmati are two of Pakistan&apos;s best-known export grades, and importers
            often have to choose between them. In short: choose 1121 when the longest grain and the greatest cooked
            elongation matter most (8.35 to 8.4 mm raw, reaching 20 to 22 mm when cooked). Choose Super Kernel when
            aroma and a fluffy texture matter most (7.2 to 7.4 mm raw, naturally aged, with a sweet floral aroma). Both
            come as White (Raw), Sella (Parboiled) or Steamed rice and ship on FOB or CIF terms.
          </p>
        </section>

        {/* Comparison Table: 1121 vs Super Kernel */}
        <section className="space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            1121 vs Super Kernel Basmati at a glance
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Feature</th>
                  <th className="py-3 px-4 font-bold">1121 Basmati</th>
                  <th className="py-3 px-4 font-bold">Super Kernel Basmati</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {atAGlanceRows.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.v1121}</td>
                    <td className="py-3 px-4 text-slate-700">{row.superKernel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 1121 Basmati Section */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            1121 Basmati Rice: Extra-Long Grain and Maximum Elongation
          </h2>
          <p>
            <Link to="/products/1121-basmati-rice" className={linkClass}>
              1121 Basmati
            </Link>{' '}
            is the grade importers choose when grain length is the selling point. The raw kernel averages 8.35 to 8.4
            mm, and after cooking the grains elongate to 20 to 22 mm while staying slender and separate. Its fragrance
            is delicate rather than strong. It is available as White (Raw), Parboiled in Golden and Creamy Sella, and
            Steamed rice.
          </p>
          <p>
            Buyers we typically supply with 1121 are in the GCC (Saudi Arabia, UAE, Qatar, Kuwait and Oman), the
            United Kingdom, the European Union and North America, as well as specialty banqueting. Want to learn more
            about the cultivar itself? Read{' '}
            <Link to="/blog/what-is-1121-basmati-rice" className={linkClass}>
              What is 1121 Basmati rice?
            </Link>
          </p>
        </section>

        {/* Super Kernel Basmati Section */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Super Kernel Basmati Rice: Aroma and Fluffy Texture
          </h2>
          <p>
            <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
              Super Kernel Basmati
            </Link>{' '}
            is naturally aged, extra-long slender rice prized for its signature sweet floral aroma, fluffy texture and
            culinary performance. The uncooked kernel is slender and needle-shaped at 7.2 to 7.4 mm on average. It is
            available as White (Raw), Parboiled (Sella) and Steamed rice.
          </p>
          <p>
            Super Kernel suits buyers in the Middle East, the United Kingdom, the European Union, Australia and North
            America, and gourmet foodservice.
          </p>
        </section>

        {/* Which Grade Should You Buy? */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Which Grade Should You Buy?
          </h2>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Choose 1121 Basmati if
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Grain length and cooked elongation are your priority</li>
              <li>Your customers expect an extra-long, slender, separate grain</li>
              <li>You supply GCC retail, banqueting or specialty channels</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Choose Super Kernel Basmati if
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Aroma and a fluffy texture matter most to your customers</li>
              <li>You want a naturally aged Basmati</li>
              <li>You supply gourmet foodservice or premium retail in the UK, EU, Australia or North America</li>
            </ul>
          </div>

          <p>
            If you are unsure, ask for samples of both from the actual lots and compare them cooked, side by side,
            before you commit to a contract.
          </p>
        </section>

        {/* White, Sella or Steamed */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            White, Sella or Steamed: Which Form to Pick
          </h2>
          <p>
            Both grades come in three processing forms. White (Raw) is milled and polished without parboiling and suits
            everyday cooking and retail. Sella (Parboiled) is parboiled before milling, with a golden or creamy colour,
            and gives firmer grains and less breakage. Steamed is steam-treated for a whiter, more uniform grain and
            suits premium presentation.
          </p>
        </section>

        {/* What to Specify in Your Order */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What to Specify in Your Order
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Grade (1121 or Super Kernel) and crop year</li>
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

        {/* Other Pakistani Basmati Grades If Neither Fits */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Other Pakistani Basmati Grades If Neither Fits
          </h2>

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
                {otherBasmatiGrades.map((row) => (
                  <tr key={row.grade} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                      {row.grade === 'Super Basmati' ? (
                        <Link to="/products/super-basmati-rice" className={linkClass}>
                          {row.grade}
                        </Link>
                      ) : row.grade === 'PK-385' ? (
                        <Link to="/products/pk-385-basmati-rice" className={linkClass}>
                          {row.grade}
                        </Link>
                      ) : (
                        row.grade
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{row.length}</td>
                    <td className="py-3 px-4 text-slate-700">{row.character}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            See all 12 varieties, including the non-Basmati range, on our{' '}
            <Link to="/products" className={linkClass}>
              rice varieties page
            </Link>
            . Comparing Pakistani Basmati against Southeast Asian aromatic rice? Read our{' '}
            <Link to="/blog/basmati-vs-jasmine-rice" className={linkClass}>
              Basmati vs jasmine rice
            </Link>{' '}
            guide, or see where Pakistan ranks among the{' '}
            <Link to="/blog/top-rice-exporting-countries" className={linkClass}>
              top rice exporting countries
            </Link>
            , or learn{' '}
            <Link to="/blog/is-basmati-rice-indian-or-pakistani" className={linkClass}>
              whether Basmati rice is Indian or Pakistani
            </Link>
            , or read our guide on{' '}
            <Link to="/blog/super-kernel-basmati-rice-price" className={linkClass}>
              Super Kernel basmati rice price
            </Link>{' '}
            or compare{' '}
            <Link to="/blog/super-basmati-rice-vs-basmati-rice" className={linkClass}>
              Super Basmati vs Basmati rice
            </Link>
            , or read our guide on{' '}
            <Link to="/blog/which-basmati-rice-is-best" className={linkClass}>
              which Basmati rice is best
            </Link>
            .
          </p>
        </section>

        {/* Quote Callout Section */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Request a Super Kernel or 1121 Basmati Price Quote
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Modular Traders and Brokerage works with licensed rice mills and exporters in Pakistan and quotes FOB and
            CIF terms from one 20-foot container upward. The price depends on the grade, form, packaging, quantity and
            destination port, so send us your requirement and we reply within one business hour.
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-3 text-sm sm:text-[16px] text-slate-700">
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a quote
            </Link>
            <span>for Super Kernel or 1121 Basmati rice.</span>
          </p>
        </section>

        {/* FAQs (All 5 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: Super Kernel vs 1121 Basmati
          </h2>

          <div className="space-y-4">
            {(post.faqs || []).slice(0, 4).map((faq) => (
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

            <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 space-y-2">
              <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                How do I get a Super Kernel Basmati rice price from Pakistan?
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Send the grade, processing form, packaging, quantity and destination port through our{' '}
                <Link to="/contact" className={linkClass}>
                  quote form
                </Link>{' '}
                or email info@modularagro.com. We respond within one business hour.
              </p>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
