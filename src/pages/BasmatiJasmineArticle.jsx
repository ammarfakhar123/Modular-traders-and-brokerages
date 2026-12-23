import React from 'react';
import { Link } from 'react-router-dom';

const atAGlanceRows = [
  {
    feature: 'Origin',
    basmati: 'Mainly India and Pakistan, grown in the foothills of the Himalayas',
    jasmine: 'Thailand, also grown in Cambodia, Laos and Vietnam',
  },
  {
    feature: 'Grain',
    basmati: 'Very long, thin and slightly tapered',
    jasmine: 'Long but slightly shorter and plumper',
  },
  {
    feature: 'Aroma',
    basmati: 'Nutty and floral',
    jasmine: 'Floral, often compared to pandan',
  },
  {
    feature: 'Cooked texture',
    basmati: 'Fluffy, dry and firm, grains stay separate',
    jasmine: 'Soft, moist and slightly sticky',
  },
  {
    feature: 'Water needed',
    basmati: 'More water, because the grain is dry and dense',
    jasmine: 'Less water',
  },
  {
    feature: 'Best for',
    basmati: 'Biryani, pilau, Indian curries, salads and grain bowls',
    jasmine: 'Thai curries, stir-fries, soups and creamy dishes',
  },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function BasmatiJasmineArticle({ post }) {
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
            Basmati vs Jasmine Rice: Differences, Taste and Which to Buy
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Basmati rice and jasmine rice compared side by side"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Snippet Target Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            The main difference between basmati and jasmine rice is the grain and how it cooks. Basmati is a long,
            thin, dry and fluffy rice with a nutty, floral aroma, and its grains stay separate. Jasmine is a slightly
            shorter, plumper rice that cooks soft, moist and a little sticky, with a floral aroma often compared to
            pandan. Both are long-grain white rice, and both are aromatic. Choose basmati for biryani, pilau and Indian
            curries. Choose jasmine for Thai curries, stir-fries and soft, creamy dishes.
          </p>
        </section>

        {/* Comparison Table: Basmati vs Jasmine */}
        <section className="space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Basmati vs jasmine rice at a glance
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[600px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Feature</th>
                  <th className="py-3 px-4 font-bold">Basmati rice</th>
                  <th className="py-3 px-4 font-bold">Jasmine rice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {atAGlanceRows.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3] whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.basmati}</td>
                    <td className="py-3 px-4 text-slate-700">{row.jasmine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* What is basmati rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What is basmati rice?
          </h2>
          <p>
            Basmati is an aromatic long-grain rice grown mainly in India and Pakistan. The grains are long and slender,
            and they stretch even longer when cooked while staying separate and fluffy. In Pakistan, Basmati is grown
            across Punjab, in districts such as Gujranwala, Hafizabad, Sheikhupura and Sialkot, where fertile soil and
            river water from the Himalayas suit the crop.
          </p>
          <p>
            Pakistani Basmati comes in several grades.{' '}
            <Link to="/products/1121-basmati-rice" className={linkClass}>
              1121 Basmati
            </Link>{' '}
            averages 8.35 to 8.4 mm raw and elongates to 20 to 22 mm when cooked.{' '}
            <Link to="/products/super-kernel-basmati-rice" className={linkClass}>
              Super Kernel Basmati
            </Link>{' '}
            is a naturally aged, slender grain of 7.2 to 7.4 mm with a sweet floral aroma and a fluffy texture. Other
            grades include Super Basmati, PK-385, PK-515, 1692, 1718 and 1509.
          </p>
        </section>

        {/* What is jasmine rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What is jasmine rice?
          </h2>
          <p>
            Jasmine is an aromatic long-grain rice used widely in Southeast Asian cooking, and the most fragrant jasmine
            comes from Thailand. The grains are softer and plumper than basmati. They cook up moist and tender, and they
            cling together slightly, which is why jasmine suits dishes where you want rice that holds sauce.
          </p>
        </section>

        {/* Which rice should you use? */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Which rice should you use?
          </h2>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Use basmati rice for
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Biryani and pilau, where each grain should stay separate</li>
              <li>Indian curries and dal</li>
              <li>Rice salads and grain bowls</li>
              <li>Restaurants and catering that need long, separate grains</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Use jasmine rice for
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Thai and other Southeast Asian curries</li>
              <li>Stir-fries and fried rice</li>
              <li>Soups and dishes that suit soft, moist rice</li>
              <li>Meals where slightly sticky rice is wanted</li>
            </ul>
          </div>
        </section>

        {/* Can you swap basmati and jasmine rice? */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Can you swap basmati and jasmine rice?
          </h2>
          <p>
            Yes, in many recipes, because both are long-grain aromatic rice. Expect a different result. Basmati will be
            drier and more separate, and jasmine will be softer and stickier. Cooking times and water also differ, so
            follow the pack instructions for each.
          </p>
        </section>

        {/* How to cook basmati and jasmine rice */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            How to cook basmati and jasmine rice
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Rinse both rice types before cooking to remove surface starch.</li>
            <li>Soak basmati for at least 30 minutes for the longest, fluffiest grains. Jasmine does not need soaking.</li>
            <li>Basmati needs more water than jasmine because it is drier and denser.</li>
            <li>Use the water ratio on the pack, because it varies by brand and by crop.</li>
          </ul>
        </section>

        {/* Buying basmati rice in bulk from Pakistan */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Buying basmati rice in bulk from Pakistan
          </h2>
          <p>
            If you import, wholesale or supply restaurants, Basmati is the grade to compare grain by grain. Modular
            Traders and Brokerage works with licensed rice mills and exporters in Pakistan and quotes Basmati and
            non-Basmati rice on FOB and CIF terms, from one 20-foot container upward. Each{' '}
            <Link to="/products" className={linkClass}>
              Basmati
            </Link>{' '}
            grade is available as White (Raw), Sella (Parboiled) or Steamed rice.
          </p>
          <p>
            Not sure which grade to choose? Read our{' '}
            <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
              comparison of Super Kernel and 1121 Basmati
            </Link>
            , our step-by-step{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              guide to importing rice from Pakistan
            </Link>
            , or see Pakistan&apos;s global ranking among the{' '}
            <Link to="/blog/top-rice-exporting-countries" className={linkClass}>
              top rice exporting countries
            </Link>
            , or read{' '}
            <Link to="/blog/super-basmati-rice-vs-basmati-rice" className={linkClass}>
              Super Basmati vs Basmati rice
            </Link>
            .
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-3">
            <span>Ready to buy?</span>
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a price quote
            </Link>
            <span>for Pakistani Basmati rice.</span>
          </p>
        </section>

        {/* FAQs (All 7 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: Basmati vs Jasmine Rice
          </h2>

          <div className="space-y-4">
            {(post.faqs || []).slice(0, 6).map((faq) => (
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
                Where can I buy Pakistani basmati rice in bulk?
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

        {/* Sources (Small text, rel noopener, target _blank) */}
        <section className="border-t border-[#D5E5DC] pt-6 space-y-2.5 text-xs text-slate-500">
          <h2 className="font-sans text-sm font-bold text-[#072B1F]">Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
            <li>
              <a
                href="https://www.foodnetwork.com/how-to/packages/food-network-essentials/basmati-vs-jasmine-rice"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                Food Network: What&apos;s the Difference Between Basmati and Jasmine Rice?
              </a>
            </li>
            <li>
              <a
                href="https://www.webstaurantstore.com/blog/4394/whats-the-difference-between-jasmine-and-basmati-rice.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                WebstaurantStore: What&apos;s the Difference Between Jasmine and Basmati Rice?
              </a>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
