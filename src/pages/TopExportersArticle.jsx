import React from 'react';
import { Link } from 'react-router-dom';

const topExportersRows = [
  { rank: 1, country: 'India', value: '12.04', share: '35.9%' },
  { rank: 2, country: 'Thailand', value: '4.50', share: '13.4%' },
  { rank: 3, country: 'Vietnam', value: '2.98', share: '8.9%' },
  { rank: 4, country: 'Pakistan', value: '2.42', share: '7.2%' },
  { rank: 5, country: 'United States', value: '1.90', share: '5.7%' },
  { rank: 6, country: 'Cambodia', value: '1.56', share: '4.7%' },
  { rank: 7, country: 'China', value: '0.99', share: '2.9%' },
  { rank: 8, country: 'Italy', value: '0.93', share: '2.8%' },
  { rank: 9, country: 'Myanmar', value: '0.92', share: '2.7%' },
  { rank: 10, country: 'Uruguay', value: '0.54', share: '1.6%' },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function TopExportersArticle({ post }) {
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
            Top Rice Exporting Countries: Where Pakistan Ranks (2027)
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Bar chart of the top 10 rice exporting countries by export value in 2025"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Snippet Target Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            India is the world&apos;s largest rice exporter, with US$12.0 billion of exports in 2025, or 35.9% of the
            global total. Thailand is second, Vietnam third and Pakistan fourth with US$2.4 billion, a 7.2% share. Global
            rice exports were worth about US$33.6 billion in 2025, and the US Department of Agriculture expects world
            rice trade to stay near record levels in 2027. This guide lists the top 10 rice exporting countries, explains
            what is driving the market in 2026 and the 2027 outlook, and shows where Pakistan fits.
          </p>
        </section>

        {/* Top 10 Table */}
        <section className="space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Top 10 rice exporting countries in the world
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Rank</th>
                  <th className="py-3 px-4 font-bold">Country</th>
                  <th className="py-3 px-4 font-bold">Rice exports 2025 (US$ billion)</th>
                  <th className="py-3 px-4 font-bold">Share of world total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {topExportersRows.map((row) => (
                  <tr
                    key={row.rank}
                    className={`align-top ${row.country === 'Pakistan' ? 'bg-[#FFFDF5] font-semibold' : ''}`}
                  >
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">{row.rank}</td>
                    <td className="py-3 px-4 font-bold text-[#072B1F]">{row.country}</td>
                    <td className="py-3 px-4 text-slate-700">{row.value}</td>
                    <td className="py-3 px-4 text-slate-700">{row.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Source:{' '}
            <a
              href="https://www.worldstopexports.com/rice-exports-country/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#072B1F]"
            >
              World&apos;s Top Exports
            </a>
            , rice exports by country, 2025 (values in US dollars, total US$33.6 billion). The top 10 countries account
            for about 86% of world rice export value.
          </p>

          <div className="pt-2 space-y-2">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              How the ranking is measured
            </h3>
            <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
              This ranking is by export value in US dollars. Value reflects both the tonnage shipped and the price per
              tonne, so a ranking by volume can look different. Always check which measure a source uses before
              comparing countries.
            </p>
          </div>
        </section>

        {/* Largest Exporter */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Which country is the largest exporter of rice?
          </h2>
          <p>
            India is the largest rice exporter by a wide margin. Its US$12.0 billion of 2025 exports are almost three
            times Thailand&apos;s US$4.5 billion, and India alone supplies more than a third of the world&apos;s rice
            export value.
          </p>
        </section>

        {/* 2026 and 2027 Outlook */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What is driving the rice export market: 2026 and the 2027 outlook
          </h2>
          <p>
            The US Department of Agriculture&apos;s{' '}
            <a
              href="https://ers.usda.gov/media/30366/rcs-26j.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              November 2026 Rice Outlook
            </a>{' '}
            gives the current picture for buyers:
          </p>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>World rice trade</strong> is forecast at 59.0 million tons in 2026 and 60.3 million tons in 2027.
              USDA calls 2027 a record, even after trimming the forecast by 1.1 million tons from the month before.
            </li>
            <li>
              <strong>India:</strong> USDA cut its 2026/27 export forecast by 1.0 million tons because of a slower export
              pace to key markets. A 5% broken rice quote of US$390 per ton on 10 November was the highest in over a
              year, with a weather-reduced 2026/27 crop outlook.
            </li>
            <li>
              <strong>Thailand:</strong> USDA cut its export forecast by 200,000 tons to 7.3 million tons because Thai
              prices remain above those of India, Vietnam and Pakistan.
            </li>
          </ul>
          <p>
            For importers, this means prices and availability are moving, and comparing quotes from more than one origin
            is worth the effort.
          </p>
        </section>

        {/* Where Pakistan Ranks */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Where Pakistan ranks and what it exports
          </h2>
          <p>
            Pakistan is the world&apos;s fourth-largest rice exporter by value, with US$2.4 billion of exports in 2025,
            ahead of the United States and Cambodia. Pakistan exports two groups of rice: aromatic{' '}
            <Link to="/products" className={linkClass}>
              Basmati
            </Link>{' '}
            and non-Basmati long grain rice. Basmati is grown in Punjab, in districts such as Gujranwala, Hafizabad,
            Sheikhupura and Sialkot, and non-Basmati rice is grown largely in Sindh. Rice ships from Karachi Port and
            Port Qasim.
          </p>
          <p>
            <Link to="/about" className={linkClass}>
              Modular Traders and Brokerage
            </Link>{' '}
            works with licensed rice mills and exporters across Punjab and Sindh. We quote{' '}
            <Link to="/products" className={linkClass}>
              12 varieties
            </Link>
            , 8 Basmati and 4 non-Basmati, as White (Raw), Sella (Parboiled) or Steamed rice on FOB and CIF terms, from
            one 20-foot container upward.
          </p>
        </section>

        {/* What the Rankings Mean If You Buy Rice */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What the rankings mean if you buy rice
          </h2>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Compare origins.</strong> Price gaps between India, Vietnam, Thailand and Pakistan change through
              the year, as the USDA&apos;s Thai price comment shows.
            </li>
            <li>
              <strong>Match the origin to the rice.</strong> Basmati comes mainly from India and Pakistan. Other long
              grain rice comes from several origins.
            </li>
            <li>
              <strong>Use a specification, not a country name.</strong> Agree grain length, broken percentage, moisture
              and packaging in the contract.
            </li>
            <li>
              <strong>Plan the logistics.</strong> Check trade terms (FOB, CFR or CIF) and export documents for each
              origin.
            </li>
          </ul>
          <p>
            New to buying from Pakistan? Read our step-by-step{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              guide to importing rice from Pakistan
            </Link>
            , or our guide to{' '}
            <Link to="/blog/rice-brokers-in-pakistan" className={linkClass}>
              rice brokers in Pakistan
            </Link>
            , or read our origin guide on{' '}
            <Link to="/blog/is-basmati-rice-indian-or-pakistani" className={linkClass}>
              whether Basmati rice is Indian or Pakistani
            </Link>
            .
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-3">
            <span>Want a price for Pakistani rice?</span>
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a quote
            </Link>
            <span>from our Karachi trade desk.</span>
          </p>
        </section>

        {/* FAQs (All 6 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: Top Rice Exporting Countries
          </h2>

          <div className="space-y-4">
            {(post.faqs || []).slice(0, 5).map((faq) => (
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
                How do I buy rice from Pakistan?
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

        {/* Sources */}
        <section className="border-t border-[#D5E5DC] pt-6 space-y-2.5 text-xs text-slate-500">
          <h2 className="font-sans text-sm font-bold text-[#072B1F]">Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
            <li>
              <a
                href="https://www.worldstopexports.com/rice-exports-country/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                World&apos;s Top Exports: Rice Exports by Country 2025
              </a>
            </li>
            <li>
              <a
                href="https://ers.usda.gov/media/30366/rcs-26j.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                USDA Economic Research Service: Rice Outlook, November 2026
              </a>
            </li>
            <li>
              <a
                href="https://www.webstaurantstore.com/blog/4394/whats-the-difference-between-jasmine-and-basmati-rice.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                Basmati origin: WebstaurantStore, What&apos;s the Difference Between Jasmine and Basmati Rice?
              </a>
            </li>
            <li>
              Pakistan grades, ports and trade terms:{' '}
              <Link to="/products" className="underline hover:text-[#072B1F]">
                modularagro.com /products page
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
