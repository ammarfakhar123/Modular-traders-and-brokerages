import React from 'react';
import { Link } from 'react-router-dom';

const growingAreasRows = [
  {
    country: 'India',
    areas: 'Northern states, including Punjab and Haryana',
    notes: 'Plains and Himalayan foothills',
  },
  {
    country: 'Pakistan',
    areas: 'Punjab province: Gujranwala, Hafizabad, Sheikhupura and Sialkot',
    notes: 'Known as the Kalar Belt, with alluvial soil and glacial river water from the Chenab and Ravi rivers',
  },
];

const pakistanBasmatiGrades = [
  { grade: '1121 Basmati', length: '8.35 – 8.4 mm' },
  { grade: 'Super Kernel Basmati', length: '7.2 – 7.4 mm' },
  { grade: 'Super Basmati', length: '7.0 – 7.2 mm' },
  { grade: 'PK-385', length: '6.8 – 7.0 mm' },
  { grade: 'PK-515', length: '7.0 – 7.2 mm' },
  { grade: 'Basmati 1692', length: '7.3 – 7.5 mm' },
  { grade: 'Basmati 1718', length: '7.3 – 7.6 mm' },
  { grade: 'Basmati 1509', length: '8.2 – 8.4 mm' },
];

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function BasmatiOriginArticle({ post }) {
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
            Is Basmati Rice Indian or Pakistani? (2027 Guide)
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Basmati rice grains from the Punjab region of Pakistan and India"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Snippet Target Intro Paragraph */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            Basmati rice is both Indian and Pakistani. It is grown in the Indo-Gangetic plains and the foothills of the
            Himalayas, a region shared by northern India and Pakistan, and both countries grow and export it. What is
            disputed is not where basmati grows but who may protect the name &ldquo;Basmati&rdquo; as a geographical
            indication in markets such as the European Union.
          </p>
        </section>

        {/* Where is basmati rice grown? */}
        <section className="space-y-5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Where is basmati rice grown?
          </h2>
          <p>
            Basmati is an aromatic long-grain rice that grows in the fertile plains at the foot of the Himalayas,
            across the Punjab region and neighbouring areas. This land is shared by India and Pakistan, which is why
            both countries have grown basmati for generations and both export it today.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[580px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Country</th>
                  <th className="py-3 px-4 font-bold">Main basmati growing areas</th>
                  <th className="py-3 px-4 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {growingAreasRows.map((row) => (
                  <tr key={row.country} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">{row.country}</td>
                    <td className="py-3 px-4 text-slate-700">{row.areas}</td>
                    <td className="py-3 px-4 text-slate-700">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2.5 pt-1">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Basmati in Pakistan
            </h3>
            <p>
              In Pakistan, basmati is grown mainly in Punjab, in districts such as Gujranwala, Hafizabad, Sheikhupura
              and Sialkot. The fertile alluvial soil and cool river water from the Himalayas give the extra-long,
              slender grains and natural fragrance that basmati is known for. Pakistan&apos;s{' '}
              <Link to="/products" className={linkClass}>
                grades
              </Link>{' '}
              include{' '}
              <Link to="/products/1121-basmati-rice" className={linkClass}>
                1121 Basmati
              </Link>
              , Super Kernel, Super Basmati, PK-385, PK-515, 1692, 1718 and 1509.
            </p>
          </div>
        </section>

        {/* GI Dispute Section */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Why is basmati rice claimed by two countries?
          </h2>
          <p>
            The disagreement is about the name, not the plant. A geographical indication (GI) is a legal protection that
            links a product name to a region, so only rice from that region can be sold under the name. India and
            Pakistan both want the word Basmati protected in the European Union, one of the biggest basmati markets.
          </p>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Between 2004 and 2008</strong>, India and Pakistan worked on a joint application to the European
              Commission, which ended in 2008.
            </li>
            <li>
              <strong>In 2018</strong>, India filed its own application for Protected Geographical Indication status for
              Basmati in the EU, and Pakistan opposed it.
            </li>
            <li>
              <strong>In 2023</strong>, Pakistan filed its own application to the EU.
            </li>
            <li>
              <strong>In the latest reports we reviewed, from September 2026</strong>, the EU had not announced a final
              decision.
            </li>
          </ul>
          <p>
            This is a legal and trade question that can change. Check the{' '}
            <a
              href="https://ec.europa.eu/agriculture/eambrosia/geographical-indications-register/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              European Commission&apos;s register
            </a>{' '}
            for the current status.
          </p>
        </section>

        {/* India vs Pakistan exports */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            India vs Pakistan: rice exports in numbers
          </h2>
          <p>
            In 2025, India was the world&apos;s largest rice exporter with US$12.0 billion of exports, 35.9% of the
            world total. Pakistan ranked fourth with US$2.4 billion, 7.2% of the total. These figures cover all rice,
            not only basmati. See our full ranking of the{' '}
            <Link to="/blog/top-rice-exporting-countries" className={linkClass}>
              top rice exporting countries
            </Link>
            .
          </p>
        </section>

        {/* What this means if you import basmati */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            What this means if you import basmati
          </h2>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Buy by specification.</strong> Agree the grade, average grain length, broken percentage, moisture
              and packaging in the contract, because these decide the quality you receive.
            </li>
            <li>
              <strong>Check the paperwork.</strong> Every shipment should carry a certificate of origin that states the
              country of origin, plus the phytosanitary certificate and quality certificate.
            </li>
            <li>
              <strong>Compare lots.</strong> Ask for samples from the actual lot and cook them side by side before you
              commit.
            </li>
            <li>
              <strong>Know your market&apos;s rules.</strong> Labelling and use of the name Basmati can be regulated in
              your country, so check with your customs broker.
            </li>
          </ul>
          <p>
            For the full buying process, read our step-by-step{' '}
            <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
              guide to importing rice from Pakistan
            </Link>
            .
          </p>
        </section>

        {/* Pakistani basmati grades at a glance */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-5 shadow-2xs text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Pakistani basmati grades at a glance
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[420px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Grade</th>
                  <th className="py-3 px-4 font-bold">Average raw grain length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                {pakistanBasmatiGrades.map((row) => (
                  <tr key={row.grade} className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">{row.grade}</td>
                    <td className="py-3 px-4 text-slate-700">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            Not sure which to pick? Read our comparison of{' '}
            <Link to="/blog/super-kernel-vs-1121-basmati-rice" className={linkClass}>
              Super Kernel and 1121 Basmati
            </Link>
            , or see all 12 varieties on our{' '}
            <Link to="/products" className={linkClass}>
              rice varieties page
            </Link>
            .
          </p>

          <p>
            <Link to="/about" className={linkClass}>
              Modular Traders and Brokerage
            </Link>{' '}
            works with licensed rice mills and exporters in Punjab and Sindh and quotes Basmati and non-Basmati rice on
            FOB and CIF terms, from one 20-foot container upward.
          </p>

          <p className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a quote
            </Link>
            <span>for Pakistani basmati rice.</span>
          </p>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions: Is Basmati Indian or Pakistani?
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

        {/* Sources */}
        <section className="border-t border-[#D5E5DC] pt-6 space-y-2.5 text-xs text-slate-500">
          <h2 className="font-sans text-sm font-bold text-[#072B1F]">Sources</h2>
          <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
            <li>
              <a
                href="https://www.euronews.com/business/2025/10/07/is-basmati-rice-indian-or-pakistani-do-not-ask-the-european-commission"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                Euronews: Is basmati rice Indian or Pakistani? (7 October 2025)
              </a>
            </li>
            <li>
              <a
                href="https://joshandmakinternational.com/pakistan-india-basmati-gi-dispute-australia-eu-ip-law/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#072B1F]"
              >
                Josh &amp; Mak International: Pakistan, India and the basmati GI dispute (August 2026)
              </a>
            </li>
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
              Pakistan growing areas and grades:{' '}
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
