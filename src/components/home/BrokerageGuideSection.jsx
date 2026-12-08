import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const brokerBenefits = [
  {
    title: 'Market connections',
    desc: 'A broker can introduce buyers to mills or trading counterparties relevant to the required variety and specification.',
  },
  {
    title: 'Requirement coordination',
    desc: 'The buyer can communicate target variety, processing form, quantity, packaging, and destination in a structured enquiry.',
  },
  {
    title: 'Quotation comparison',
    desc: 'Offers can be compared more meaningfully when they use the same product specification, quantity, and delivery basis.',
  },
  {
    title: 'Trade communication',
    desc: 'A brokerage desk can help coordinate discussions between the buyer, mill, and other parties involved in the transaction.',
  },
];

const buyerChecks = [
  {
    step: '01',
    title: "Confirm the broker's role",
    desc: 'Ask whether the desk acts as an introducing broker, sourcing coordinator, commission agent, or another agreed role, how it is compensated, and which party it represents.',
  },
  {
    step: '02',
    title: 'Identify the seller and supplying mill',
    desc: 'Establish the legal seller under the contract and, where applicable, the mill expected to supply the lot. Verify business details and payment instructions independently.',
  },
  {
    step: '03',
    title: 'Agree the product specification',
    desc: 'Write down variety, origin, processing form, moisture, broken percentage, grain parameters, packaging, and any destination-specific limits.',
  },
  {
    step: '04',
    title: 'Arrange samples and inspection',
    desc: 'Agree how samples are selected, who pays for testing, whether an independent inspection applies, and what happens if goods fail the agreed specification.',
  },
  {
    step: '05',
    title: 'Review contract and payment terms',
    desc: 'Confirm quantity, price, delivery basis, payment schedule, quality clauses, shipment window, responsibilities, and dispute process before sending funds.',
  },
  {
    step: '06',
    title: 'Clarify shipment and documentation',
    desc: "Confirm the loading port, shipment method, document responsibilities, and destination requirements with the relevant parties and the buyer's customs adviser.",
  },
];

const qualitySpecs = [
  'Rice variety and declared origin or mill.',
  'Processing form: White (Raw), Parboiled (Sella), or Steamed.',
  'Broken percentage and the method used to determine it.',
  'Moisture limit and grain measurements.',
  'Foreign matter, damaged or discoloured grains, and other agreed quality limits.',
  'Any destination-specific residue, food-safety, labelling, or certification requirements.',
];

const enquiryItems = [
  'Required variety and origin, if specified.',
  'Processing form and complete quality specification.',
  'Order quantity and preferred packaging.',
  'Destination country and named port.',
  'Preferred shipment window.',
  'Quotation basis: FOB, CFR, or CIF.',
  'Inspection, certification, labelling, or other destination-specific requirements.',
];

export default function BrokerageGuideSection() {
  return (
    <section
      id="rice-brokerage-guide"
      className="py-12 sm:py-16 lg:py-20 bg-white text-slate-800 border-b border-[#D5E5DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
            <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
              Modular Traders and Brokerage &bull; Buyer Reference Guide
            </span>
          </div>

          <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
            Rice Brokerage in Pakistan: A Guide for International Buyers
          </h2>

          <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
            International buyers sourcing rice from Pakistan may work directly with a mill, an exporter, or a trading and brokerage desk. A rice mill processes the product, an exporter or seller enters into the relevant sales arrangement, and a brokerage desk connects buyers with suitable market participants and helps coordinate the sourcing process.
          </p>
        </div>

        {/* 1. Brokerage Desk Role & Why Work with a Rice Broker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-5 bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-3">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              What Does a Rice Brokerage Desk Do?
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Depending on the transaction and agreed scope, a brokerage desk helps identify available varieties, communicate specifications, request mill quotations, coordinate samples or inspection arrangements, and facilitate communication around contracts, documentation, and shipment planning.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-[#D5E5DC]">
              A broker is not automatically the manufacturer, mill owner, exporter of record, or seller under the contract. Buyers should confirm in writing which legal entity sells the goods, issues the commercial invoice, receives payment, and holds each contractual obligation.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F] mb-1">
                Why Work with a Rice Broker in Pakistan?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                For an overseas buyer unfamiliar with the local rice market, a brokerage desk provides a structured point of coordination when comparing sourcing options.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {brokerBenefits.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5"
                >
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Basmati and Non-Basmati Comparison */}
        <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
          <div className="space-y-1.5 max-w-3xl">
            <h3 className="font-sans text-lg sm:text-2xl font-bold text-[#072B1F]">
              Basmati and Non-Basmati: Defining the Buyer&apos;s Requirement
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Basmati rice is generally selected for its characteristic aroma and cooking qualities, while non-Basmati rice covers commercial varieties assessed by grain profile, processing form, broken percentage, consistency, and price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[#D5E5DC] p-4 sm:p-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="font-sans text-base font-bold text-[#072B1F]">Basmati</h4>
                <Link
                  to="/products?category=Basmati+Rice"
                  className="text-xs font-semibold text-[#155437] hover:underline"
                >
                  Basmati Grades &rarr;
                </Link>
              </div>
              <p>
                <strong className="text-[#072B1F]">Examples to enquire about:</strong> Super Kernel Basmati and other available Basmati grades.
              </p>
              <p>
                <strong className="text-[#072B1F]">Buyer checks:</strong> Variety identity, aroma-related grade requirements, grain profile, moisture, and broken percentage.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-[#D5E5DC] p-4 sm:p-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="font-sans text-base font-bold text-[#072B1F]">Non-Basmati</h4>
                <Link
                  to="/products?category=Non-Basmati+Rice"
                  className="text-xs font-semibold text-[#155437] hover:underline"
                >
                  Non-Basmati Grades &rarr;
                </Link>
              </div>
              <p>
                <strong className="text-[#072B1F]">Examples to enquire about:</strong> IRRI-6, IRRI-9, and PK-348, subject to availability.
              </p>
              <p>
                <strong className="text-[#072B1F]">Buyer checks:</strong> Variety identity, grain profile, processing form, moisture, and broken percentage.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Avoid requesting a quotation using only broad descriptions such as &ldquo;Basmati&rdquo; or &ldquo;long-grain rice.&rdquo; A precise variety and written specification help assess whether offers are comparable.
          </p>
        </div>

        {/* 3. What International Buyers Should Check */}
        <div className="space-y-4">
          <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#072B1F]">
            What International Buyers Should Check Before Working with a Rice Broker
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {buyerChecks.map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 space-y-2"
              >
                <span className="text-xs font-mono font-bold text-[#B8860B]">{item.step}</span>
                <h4 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Quality Specs, Packaging & Shipment, Incoterms, Export Docs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-3">
            <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
              Quality Specifications: What Should Be Written Down?
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {qualitySpecs.map((spec) => (
                <li key={spec} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-[#D5E5DC]">
              Pre-shipment sampling and independent laboratory analysis through providers such as SGS or Cotecna are possible quality-control arrangements; availability, scope, acceptance limits, and cost must be confirmed per lot and contract.
            </p>
          </div>

          <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
              Processing, Packaging &amp; Shipment Coordination
            </h3>
            <p>
              Buyers may enquire about <strong>White (Raw)</strong>, <strong>Parboiled (Sella)</strong>, or <strong>Steamed</strong> rice depending on the selected variety and mill.
            </p>
            <p>
              <strong>Packaging:</strong> 50 kg and 25 kg polypropylene bags, 25 kg BOPP bags, 5 kg retail packs, and bulk bags (confirmed with the supplying mill).
            </p>
            <p>
              <strong>Shipments:</strong> 20-foot or 40-foot containers and bulk-vessel arrangements for suitable volumes via <strong>Karachi Port (KPT)</strong> and <strong>Port Qasim</strong>, with loading port, window, freight, and quantity confirmed per transaction.
            </p>
          </div>

          <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
              FOB Karachi, CFR and CIF: Delivery Basis
            </h3>
            <p>
              <strong>FOB:</strong> Seller places the goods on board the buyer-nominated vessel at the named port of shipment.
            </p>
            <p>
              <strong>CFR:</strong> Seller contracts and pays for carriage to the named destination port, while risk transfers on board at the port of shipment.
            </p>
            <p>
              <strong>CIF:</strong> Seller also obtains the required insurance cover under the applicable Incoterms rule. Confirm included/excluded costs and the exact Incoterms version in the contract.
            </p>
          </div>

          <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h3 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
              Export Documentation and Responsibilities
            </h3>
            <p>
              Depending on destination rules, relevant documents may include a commercial invoice, packing list, Bill of Lading, certificate of origin, phytosanitary certificate, and inspection or quality report.
            </p>
            <p>
              Confirm required documents before shipment with the importer and customs broker. A brokerage desk coordinates communication, while the contract specifies which party obtains, issues, checks, and delivers each document.
            </p>
          </div>
        </div>

        {/* 5. How Modular Traders Works & What to Include in an Enquiry */}
        <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              How Modular Traders and Brokerage Works
            </h3>
            <p>
              Modular Traders and Brokerage is a Karachi-based rice trading and brokerage desk connecting international buyers with established mills across Pakistan. Its business model is based on brokerage, trade facilitation, and sourcing coordination — not rice manufacturing.
            </p>
            <p>
              <strong>Portfolio &amp; Corridors:</strong> Super Kernel Basmati, IRRI-6, IRRI-9, PK-348, Sindh Basmati / D-98, Parboiled (Sella), and custom sourcing enquiries across the Middle East and GCC, East Africa, Southeast Asia, and Europe.
            </p>
            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#072B1F] hover:bg-[#155437] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition"
              >
                Send a Sourcing Enquiry
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
              What to Include in a Rice Sourcing Enquiry
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {enquiryItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              If every specification is not finalized yet, share your intended market and ask which available options may fit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
