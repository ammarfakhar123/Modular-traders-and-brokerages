import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Globe2,
  Package,
  Scale,
  ShieldCheck,
  Ship,
} from 'lucide-react';

const brokerBenefits = [
  {
    title: 'Market Connections',
    desc: 'A broker can introduce buyers to mills or trading counterparties relevant to the required variety and specification.',
  },
  {
    title: 'Requirement Coordination',
    desc: 'The buyer can communicate target variety, processing form, quantity, packaging, and destination in a structured enquiry.',
  },
  {
    title: 'Quotation Comparison',
    desc: 'Offers can be compared more meaningfully when they use the same product specification, quantity, and delivery basis.',
  },
  {
    title: 'Trade Communication',
    desc: 'A brokerage desk can help coordinate discussions between the buyer, mill, and other parties involved in the transaction.',
  },
];

const buyerChecks = [
  {
    step: '01',
    title: "Confirm the broker's role",
    desc: 'Ask whether the desk acts as an introducing broker, sourcing coordinator, commission agent, or another agreed role. Confirm how it is compensated and whether it represents the buyer, seller, or both.',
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
    desc: 'Agree how samples are selected, who pays for testing, whether an independent inspection is required, which tests apply, and what happens if the goods fail the agreed specification.',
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

export default function BrokerageGuideSection({ onOpenQuote }) {
  return (
    <section id="brokerage-guide" className="py-12 sm:py-20 lg:py-24 bg-white text-slate-800 border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 lg:space-y-20">
        {/* ============================================================
            1. WHAT DOES A RICE BROKERAGE DESK DO? + WHY WORK WITH ONE
           ============================================================ */}
        <div className="space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
                <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
                  International Buyer Guide &bull; Brokerage Scope
                </span>
              </div>

              <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
                What Does a Rice Brokerage Desk Do?
              </h2>

              <p className="text-xs sm:text-base text-slate-700 leading-relaxed">
                A rice mill processes the product, an exporter or seller enters into the relevant sales arrangement, and a brokerage desk connects buyers with suitable market participants and helps coordinate the sourcing process. Depending on the agreed scope, a brokerage desk may identify available varieties, communicate specifications, request mill quotations, coordinate samples or inspection arrangements, and facilitate communication around contracts, documentation, and shipment planning.
              </p>

              <div className="rounded-xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#072B1F] block mb-1">Role &amp; Legal Clarity:</strong>
                A broker is not automatically the manufacturer, mill owner, exporter of record, or seller under the contract. Buyers should establish which legal entity sells the goods, issues the commercial invoice, receives payment, and holds each contractual obligation before placing an order or sending payment.
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div>
                <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#072B1F] mb-1.5">
                  Why Work with a Rice Broker in Pakistan?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  For an overseas buyer unfamiliar with the local rice market, a brokerage desk provides a single point of coordination when comparing sourcing options across mills.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {brokerBenefits.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5"
                  >
                    <h4 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                The broker&apos;s exact responsibilities should always be confirmed in writing, and buyers should independently verify counterparties, contracts, payment instructions, and quality or shipment claims.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================
            2. BASMATI AND NON-BASMATI: DEFINING THE BUYER'S REQUIREMENT
           ============================================================ */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
                Defining the Buyer&apos;s Requirement
              </span>
            </div>
            <h2 className="font-sans text-xl xs:text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#072B1F]">
              Basmati and Non-Basmati Rice Comparison
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Basmati rice is generally selected for its characteristic aroma and cooking qualities. Non-Basmati rice covers a wider range of commercial varieties assessed according to grain profile, processing form, broken percentage, consistency, and price. Neither category is automatically the right choice for every market.
            </p>
          </div>

          {/* Unified Responsive Comparison Grid (Clean on Phone & Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-2xl bg-white border border-[#D5E5DC] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#072B1F]">
                  Basmati Rice
                </h3>
                <Link
                  to="/products?category=Basmati+Rice"
                  className="text-[11px] font-bold text-[#155437] hover:underline"
                >
                  View Basmati Grades &rarr;
                </Link>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <div>
                  <span className="font-bold text-[#072B1F] block text-[11px] uppercase tracking-wider mb-0.5">
                    Examples to enquire about
                  </span>
                  Super Kernel Basmati and other available Basmati grades.
                </div>
                <div>
                  <span className="font-bold text-[#072B1F] block text-[11px] uppercase tracking-wider mb-0.5">
                    Buyer checks
                  </span>
                  Variety identity, aroma-related grade requirements, grain profile, moisture, and broken percentage.
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#D5E5DC] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#072B1F]">
                  Non-Basmati Rice
                </h3>
                <Link
                  to="/products?category=Non-Basmati+Rice"
                  className="text-[11px] font-bold text-[#155437] hover:underline"
                >
                  View Non-Basmati Grades &rarr;
                </Link>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <div>
                  <span className="font-bold text-[#072B1F] block text-[11px] uppercase tracking-wider mb-0.5">
                    Examples to enquire about
                  </span>
                  IRRI-6, IRRI-9, and PK-348, subject to availability.
                </div>
                <div>
                  <span className="font-bold text-[#072B1F] block text-[11px] uppercase tracking-wider mb-0.5">
                    Buyer checks
                  </span>
                  Variety identity, grain profile, processing form, moisture, and broken percentage.
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Buyers should avoid requesting a quotation using only a broad description such as &ldquo;Basmati&rdquo; or &ldquo;long-grain rice.&rdquo; A precise variety and written specification make it easier to assess whether two offers are comparable.
          </p>
        </div>

        {/* ============================================================
            3. WHAT INTERNATIONAL BUYERS SHOULD CHECK BEFORE WORKING WITH A RICE BROKER
           ============================================================ */}
        <div className="space-y-6 sm:space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
                Due Diligence Checklist
              </span>
            </div>
            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18]">
              What International Buyers Should Check Before Working with a Rice Broker
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {buyerChecks.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-6 flex flex-col justify-between space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#072B1F] text-[#CFA744] font-mono text-xs font-bold">
                    {item.step}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#155437]" />
                </div>
                <h3 className="font-sans text-base font-bold text-[#072B1F]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            4. QUALITY SPECS, PACKAGING/SHIPMENT, INCOTERMS & DOCUMENTATION
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* Quality Specifications */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#D5E5DC] flex items-center justify-center text-[#155437] shrink-0">
                <ClipboardCheck className="w-4 h-4" />
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#072B1F]">
                Quality Specifications: What Should Be Written Down?
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              A quotation should be based on a written product specification, not a product name alone. Depending on the variety and requirements, specify:
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {qualitySpecs.map((spec) => (
                <li key={spec} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-[#D5E5DC]">
              Pre-shipment sampling and independent laboratory analysis through providers such as SGS or Cotecna can be arranged as quality-control measures. Availability, scope, provider, acceptance limits, and cost must be confirmed for each specific lot and contract.
            </p>
          </div>

          {/* Processing, Packaging & Shipment Coordination */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#D5E5DC] flex items-center justify-center text-[#155437] shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#072B1F]">
                Processing, Packaging &amp; Shipment Coordination
              </h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                Depending on the selected variety and mill, buyers may enquire about <strong>White (Raw)</strong>, <strong>Parboiled (Sella)</strong>, or <strong>Steamed</strong> rice.
              </p>
              <p>
                <strong>Packaging options:</strong> 50 kg and 25 kg polypropylene bags, 25 kg BOPP bags, 5 kg retail packs, and bulk bags — actual availability and suitability are confirmed with the supplying mill.
              </p>
              <p>
                <strong>Shipment planning:</strong> 20-foot or 40-foot containers, with bulk-vessel arrangements for suitable volumes. Dispatched via <strong>Karachi Port (KPT)</strong> and <strong>Port Qasim</strong>, with loading port, shipment window, freight arrangements, and loading quantity confirmed per transaction.
              </p>
            </div>
          </div>

          {/* FOB Karachi, CFR and CIF */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#D5E5DC] flex items-center justify-center text-[#155437] shrink-0">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#072B1F]">
                FOB Karachi, CFR and CIF: Understand the Delivery Basis
              </h3>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>FOB (Free On Board):</strong> The seller&apos;s delivery obligations extend to placing the goods on board the vessel nominated by the buyer at the named port of shipment.
              </p>
              <p>
                <strong>CFR (Cost and Freight):</strong> The seller contracts and pays for carriage to the named destination port, while risk transfers when the goods are on board at the port of shipment.
              </p>
              <p>
                <strong>CIF (Cost, Insurance and Freight):</strong> Along with carriage, the seller obtains the required insurance cover under the applicable Incoterms rule.
              </p>
              <p className="text-xs text-slate-600 pt-1 border-t border-[#D5E5DC]">
                Confirm which costs are included or excluded (freight, insurance, destination charges, duties, local handling) and verify the exact Incoterms version and named port in the contract.
              </p>
            </div>
          </div>

          {/* Export Documentation and Responsibilities */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#D5E5DC] flex items-center justify-center text-[#155437] shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#072B1F]">
                Export Documentation and Responsibilities
              </h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                Depending on destination rules and the transaction, relevant documents may include a <strong>commercial invoice</strong>, <strong>packing list</strong>, <strong>Bill of Lading</strong>, <strong>certificate of origin</strong>, <strong>phytosanitary certificate</strong>, and <strong>inspection or quality report</strong>.
              </p>
              <p>
                Required documents should be confirmed before shipment with the importer, customs broker, and relevant authorities. A brokerage desk may coordinate communication about documentation, while the contract specifies which party is responsible for obtaining, issuing, checking, and delivering each document.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================
            5. HOW MODULAR TRADERS WORKS & WHAT TO INCLUDE IN AN ENQUIRY
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl bg-[#072B1F] text-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CFA744]">
                <Building2 className="w-4 h-4" />
                <span>How Modular Traders and Brokerage Works</span>
              </div>

              <h3 className="font-sans text-xl sm:text-2xl font-extrabold leading-snug">
                Brokerage, Trade Facilitation &amp; Sourcing Coordination
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Modular Traders and Brokerage is a Karachi-based rice trading and brokerage desk connecting international buyers with established mills across Pakistan. Its business model is based on brokerage, trade facilitation, and sourcing coordination — not rice manufacturing.
              </p>

              <div className="rounded-xl bg-white/10 border border-white/15 p-4 space-y-2 text-xs text-slate-200 leading-relaxed">
                <div className="flex items-start gap-2">
                  <Globe2 className="w-4 h-4 text-[#CFA744] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-white">Target Trade Corridors:</strong> Middle East and GCC, East Africa, Southeast Asia, and Europe.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Ship className="w-4 h-4 text-[#CFA744] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-white">Portfolio Scope:</strong> Super Kernel Basmati, IRRI-6, IRRI-9, PK-348, Sindh Basmati / D-98, Parboiled (Sella), and custom sourcing enquiries, subject to mill and buyer confirmation.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenQuote}
                className="bg-[#CFA744] hover:bg-[#b89336] text-[#072B1F] font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer text-center"
              >
                Submit a Sourcing Enquiry
              </button>
              <Link
                to="/products"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
              >
                <span>Browse Variety Specs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#CFA744]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl bg-[#FAF8F3] border border-[#D5E5DC] p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B] block">
                Structured Enquiry Checklist
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#072B1F]">
                What to Include in a Rice Sourcing Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To help our brokerage desk assess your requirement and coordinate relevant mill options, please provide:
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                {enquiryItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#155437] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-[#D5E5DC]">
              If you have not finalized every specification, explain your intended market and ask which available options may fit. Avoid comparing prices until the product and delivery basis are clear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
