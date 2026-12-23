import React from 'react';
import { Link } from 'react-router-dom';

const atAGlanceSteps = [
  { id: 'step-1', label: 'Decide which Pakistani rice you need (Basmati or non-Basmati, and the processing form)' },
  { id: 'step-2', label: 'Find a reliable source: mill, exporter or broker' },
  { id: 'step-3', label: 'Agree the specification and approve samples' },
  { id: 'step-4', label: 'Choose your trade terms: FOB, CFR or CIF' },
  { id: 'step-5', label: 'Agree payment terms' },
  { id: 'step-6', label: 'Arrange inspection and loading' },
  { id: 'step-7', label: 'Collect the export documents' },
  { id: 'step-8', label: 'Ship, clear customs and take delivery' },
];

export default function ImportGuideArticle({ post }) {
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
            How to Import Rice from Pakistan: Step-by-Step Buyer&apos;s Guide
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Published {post.publishedDisplay} | Last updated {post.updatedDisplay}
          </p>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D5E5DC] bg-[#FAF8F3] shadow-sm">
            <img
              src={post.coverImage}
              alt="Containers of Pakistani Basmati rice being loaded for export"
              width={1200}
              height={630}
              className="w-full h-auto object-cover"
            />
          </div>
        </header>

        {/* Intro Paragraphs */}
        <section className="space-y-4 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
          <p>
            To import rice from Pakistan, you agree a rice grade and specification with a Pakistani mill or exporter, fix trade terms (FOB, CFR or CIF) and payment terms, have the lot inspected before loading, and receive the export documents your customs authority needs: a phytosanitary certificate, certificate of origin, bill of lading, packing list and quality certificate. A rice broker can run the sourcing and coordination between you and the mill so you deal with one point of contact.
          </p>
          <p>
            This guide walks through each step in the order a first-time importer meets it, with the terms and documents explained in plain language.
          </p>
        </section>

        {/* 8 Steps at a Glance */}
        <section className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            The 8 steps to import rice from Pakistan at a glance
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-slate-700">
            {atAGlanceSteps.map((step) => (
              <li key={step.id}>
                <a
                  href={`#${step.id}`}
                  className="text-[#072B1F] hover:text-[#155437] underline decoration-[#B8860B]/60 underline-offset-4 font-medium transition"
                >
                  {step.label}
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* Step 1 */}
        <section id="step-1" className="scroll-mt-28 space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 1: Decide Which Pakistani Rice You Need
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Pakistan exports two broad categories of rice, and the choice drives price, packaging and your end customer.
          </p>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Basmati rice from Pakistan
            </h3>
            <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
              Basmati is an aromatic, extra-long slender grain grown mainly in Punjab, in districts such as Gujranwala, Hafizabad, Sheikhupura and Sialkot. It elongates strongly when cooked and stays fluffy and separate, which is why it is bought for biryani, pulao, retail packs and restaurants. Common export grades include{' '}
              <Link
                to="/products/1121-basmati-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                1121 Basmati
              </Link>{' '}
              (one of the longest grains, around 8.35 mm raw),{' '}
              <Link
                to="/products/super-kernel-basmati-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                Super Kernel
              </Link>
              ,{' '}
              <Link
                to="/products/super-basmati-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                Super Basmati
              </Link>
              , PK-385, PK-515, 1692, 1718 and 1509. If you are deciding between the two flagship export grades, read our comparison guide:{' '}
              <Link
                to="/blog/super-kernel-vs-1121-basmati-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                Super Kernel vs 1121 Basmati
              </Link>
              , or see what sets the{' '}
              <Link
                to="/blog/super-kernel-basmati-rice-price"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                Super Kernel basmati rice price
              </Link>
              .
              . Choosing between South Asian and Southeast Asian aromatic styles? See our{' '}
              <Link
                to="/blog/basmati-vs-jasmine-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                Basmati vs jasmine rice
              </Link>{' '}
              comparison, or read our neutral overview on{' '}
              <Link
                to="/blog/is-basmati-rice-indian-or-pakistani"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                whether Basmati rice is Indian or Pakistani
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Non-Basmati long grain rice from Pakistan
            </h3>
            <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
              Non-Basmati long grain rice, grown largely in Sindh, is a firm-milled, durable, lower-priced rice for volume markets.{' '}
              <Link
                to="/products/irri-6-long-grain-white-rice"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                IRRI-6
              </Link>
              , IRRI-9 (C9), PK-386 and KS-282 are the grades importers ask for most. Wholesalers, food processors and bulk buyers choose it for price and shipping durability.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              Processing form: White, Sella or Steamed
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
              <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#072B1F] text-white">
                    <th className="py-3 px-4 font-bold">Form</th>
                    <th className="py-3 px-4 font-bold">What it is</th>
                    <th className="py-3 px-4 font-bold">Typically chosen for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5E5DC]">
                  <tr className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                      White (Raw)
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      Milled and polished without parboiling
                    </td>
                    <td className="py-3 px-4 text-slate-700">Everyday cooking, retail</td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                      Sella (Parboiled)
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      Parboiled before milling, golden or creamy colour
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      Firmer grains, less breakage, long shelf life
                    </td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                      Steamed
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      Steam-treated for a whiter, more uniform grain
                    </td>
                    <td className="py-3 px-4 text-slate-700">Premium presentation</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
              Browse the full range on our{' '}
              <Link
                to="/products"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                rice varieties page
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Step 2 */}
        <section id="step-2" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 2: Find a Reliable Source: Mill, Exporter or Broker
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Importers usually source Pakistani rice in one of three ways:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <li>
              <strong>Directly from a mill.</strong> Best pricing in theory, but you need to verify the mill&apos;s licence, capacity and lot consistency yourself.
            </li>
            <li>
              <strong>From a rice exporter or trading house.</strong> Convenient, but the margin is built into the price and you may not see the mill.
            </li>
            <li>
              <strong>Through a rice broker.</strong> A broker connects you with licensed mills and exporters, negotiates on your behalf, confirms specifications and coordinates inspection and documents, normally for a transparent commission. Read more in our guide to{' '}
              <Link
                to="/blog/rice-brokers-in-pakistan"
                className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
              >
                rice brokers in Pakistan
              </Link>
              .
            </li>
          </ul>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Whichever route you choose, ask for the mill&apos;s name, a sample, and written specifications before you agree on price. For wider market context, see our guide on the{' '}
            <Link
              to="/blog/top-rice-exporting-countries"
              className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
            >
              top rice exporting countries
            </Link>
            .
          </p>
        </section>

        {/* Step 3 */}
        <section id="step-3" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 3: Agree the Specification and Approve Samples
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            A rice contract is only as good as its specification. Define these points in writing:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <li>Variety and crop year (for example 1121 Basmati, new crop or aged)</li>
            <li>Processing form: White, Sella or Steamed</li>
            <li>Average grain length in millimetres</li>
            <li>Broken percentage and purity (the share of other varieties allowed)</li>
            <li>Moisture content</li>
            <li>Packaging: 1 kg, 5 kg, 25 kg or 50 kg bags, or bulk</li>
            <li>Quantity and loading period</li>
          </ul>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Request a physical sample or a lab-tested sample from the actual lot. Agree that the shipment must match the approved sample and the contract specification.
          </p>
        </section>

        {/* Step 4 */}
        <section id="step-4" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 4: Choose Your Trade Terms: FOB, CFR or CIF
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Trade terms (Incoterms) decide who pays for what, and where risk passes from seller to buyer.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[#D5E5DC] bg-white">
            <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#072B1F] text-white">
                  <th className="py-3 px-4 font-bold">Term</th>
                  <th className="py-3 px-4 font-bold">Seller pays for</th>
                  <th className="py-3 px-4 font-bold">You pay for</th>
                  <th className="py-3 px-4 font-bold">Best when</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E5DC]">
                <tr className="align-top">
                  <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                    FOB (Free on Board)
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Goods and loading at the Pakistani port
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Sea freight, insurance, import duties
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    You have your own freight forwarder or want freight control
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                    CFR (Cost and Freight)
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Goods, loading and sea freight to your port
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Insurance, import duties
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    You want freight handled but insure the cargo yourself
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-bold text-[#072B1F] bg-[#FAF8F3]">
                    CIF (Cost, Insurance and Freight)
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Goods, loading, freight and marine insurance to your port
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    Import duties and local charges
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    You want a landed price with less to arrange
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Pakistani rice normally ships from Karachi Port or Port Qasim. Ask for quotes on the terms you prefer and compare them on a like-for-like basis.
          </p>
        </section>

        {/* Step 5 */}
        <section id="step-5" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 5: Agree Payment Terms
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Payment terms are negotiated between buyer and seller. The usual structures for rice export are:
          </p>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <li>
              <strong>Letter of credit (L/C):</strong> your bank guarantees payment once the seller presents compliant documents. Common for first orders and larger contracts.
            </li>
            <li>
              <strong>Telegraphic transfer (TT):</strong> a bank transfer, often an advance payment with the balance against copies of shipping documents.
            </li>
          </ul>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            A trusted broker can help structure terms that protect both sides, especially on a first shipment.
          </p>
        </section>

        {/* Step 6 (24-26 tons paragraph held pending client confirmation) */}
        <section id="step-6" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 6: Arrange Inspection and Loading
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Before the container is sealed, the lot should be checked against the contract: moisture, broken percentage, grain length, purity and packing. Many buyers use an independent inspection company for pre-shipment inspection, and reputable suppliers also run Sortex cleaning and lab testing. Inspection catches problems at the mill, when they can still be fixed, instead of at your port.
          </p>
        </section>

        {/* Step 7 (Halal bullet held pending client confirmation) */}
        <section id="step-7" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 7: Collect the Export Documents
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Your customs authority and bank will ask for a full document set. For a rice shipment from Pakistan this normally includes:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <li>
              <strong>Phytosanitary certificate:</strong> confirms the rice meets plant-health requirements
            </li>
            <li>
              <strong>Certificate of origin:</strong> proves the rice was produced in Pakistan
            </li>
            <li>
              <strong>Quality certificate:</strong> records the inspected specification
            </li>
            <li>
              <strong>Bill of lading:</strong> the shipping line&apos;s receipt and title document for the cargo
            </li>
            <li>
              <strong>Commercial invoice and packing list:</strong> the value and contents of each container
            </li>
          </ul>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Check your own country&apos;s import rules for any extra documents, permits or labelling requirements before the order is placed.
          </p>
        </section>

        {/* Step 8 */}
        <section id="step-8" className="scroll-mt-28 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Step 8: Ship, Clear Customs and Take Delivery
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Once loaded, the shipping line issues the bill of lading and the vessel sails to your port. Rice is generally classified under HS code 1006, but confirm the exact tariff line, duty rate and any quota or licence requirement with your customs broker. After the documents are presented and duties are paid, the container is released for delivery.
          </p>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Loading timelines depend on mill stock, the season and shipping line schedules, so ask for a realistic loading period when you request a quote.
          </p>
        </section>

        {/* Common Mistakes */}
        <section className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Common Mistakes When Importing Rice from Pakistan
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <li>
              <strong>Buying on price alone.</strong> A low quote with a vague specification often means higher broken percentage or mixed varieties.
            </li>
            <li>
              <strong>Skipping the sample.</strong> Always approve a sample from the actual lot.
            </li>
            <li>
              <strong>No pre-shipment inspection.</strong> Problems found at destination are far harder to claim for.
            </li>
            <li>
              <strong>Unclear trade terms.</strong> Write FOB, CFR or CIF and the named port into the contract.
            </li>
            <li>
              <strong>Ignoring destination rules.</strong> Duties, quotas and document requirements vary by country.
            </li>
          </ul>
        </section>

        {/* How Modular Traders Helps International Buyers */}
        <section className="bg-white rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4 shadow-2xs">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            How Modular Traders Helps International Buyers
          </h2>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            <Link
              to="/about"
              className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
            >
              Modular Traders and Brokerage
            </Link>{' '}
            works with licensed rice mills and exporters across Punjab and Sindh, and acts as your representative in Pakistan: we shortlist suppliers, confirm specifications against the real lot, coordinate pre-shipment quality checks and the export documents, and quote on FOB or CIF terms. We reply to sourcing enquiries within one business hour.
          </p>
          <p className="text-sm sm:text-[16px] text-slate-700 leading-[1.75]">
            Tell us the variety, processing form, packaging, quantity and destination port and we will send a price indication.
          </p>
          <div>
            <Link
              to="/contact"
              className="inline-block bg-[#072B1F] hover:bg-[#155437] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-xs"
            >
              Request a quote
            </Link>
          </div>
        </section>

        {/* Frequently Asked Questions (All 6 answers visible in HTML; H3 + P) */}
        <section className="space-y-5">
          <h2 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
            Frequently Asked Questions About Importing Rice from Pakistan
          </h2>

          <div className="space-y-4">
            {post.faqs.map((faq) => (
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
                How do I get a price quote for Pakistani rice?
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Send the rice variety, processing form, packaging, quantity and destination port through our{' '}
                <Link
                  to="/contact"
                  className="text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]"
                >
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
