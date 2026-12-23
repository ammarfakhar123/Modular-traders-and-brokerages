import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Package,
  Ship,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Globe2,
  Compass,
  FileText,
  BadgeCheck,
  Wheat,
} from 'lucide-react';
import { useProductBySlug } from '@/repositories/productRepository';
import { siteConfig } from '@/config/site';

const VARIETY_ENHANCEMENTS = {
  '1121-basmati-rice': {
    metaTitle: '1121 Basmati Rice Price & Specification | Pakistan Export',
    metaDescription:
      '1121 Basmati rice (Kainat) from Pakistan: 8.35 – 8.4 mm raw grain, 20 – 22 mm cooked. Specification, packaging and FOB or CIF quote.',
    canonicalUrl: 'https://www.modularagro.com/products/1121-basmati-rice',
    whatsappText:
      'Hello%2C%20I%20would%20like%20a%20price%20quote%20for%201121%20Basmati%20rice%20(FOB%20%2F%20CIF)',
    mainImageAlt:
      '1121 Basmati rice from Pakistan: extra-long grain, 8.35 to 8.4 mm average length',
    h1: '1121 Basmati Rice from Pakistan',
    lengthPrefix: '1121 basmati rice length:',
    logisticsH2: '1121 Basmati Rice Sourcing & Export Logistics from Pakistan',
    tradeDeskH2: 'Request 1121 Basmati Rice Price: Commercial Export Quote',
    dossierH2: 'What Is 1121 Basmati Rice? Extra-Long Grain Kainat Basmati',
    processingH2: '1121 Basmati Rice Types: White (Raw), Sella and Steamed',
    processingCards: {
      white: '1121 White (Raw) Basmati Rice',
      sella: '1121 Parboiled (Sella) Basmati Rice',
      steamed: '1121 Steamed Basmati Rice',
    },
    formChoicePrefix: 'Learn how White, Steam and Sella rice are processed on our ',
    specH2: '1121 Basmati Rice Specification: Export Quality Parameters & Lab Standards',
    tolerancesH4: '1121 Basmati Rice Quality Tolerances',
    pesticideH3: 'Pesticide-Washed & Residue-Tested 1121 Basmati Rice',
    characteristicsH2: '1121 Basmati Rice Key Characteristics (Verified)',
    targetMarketsH3: 'Suitable Target Buyers & Markets for 1121 Basmati Rice',
    targetMarketsBody:
      'GCC (Saudi Arabia, UAE, Qatar, Kuwait, Oman), United Kingdom, European Union, North America, and Specialty Banqueting.',
    packagingH2: '1121 Basmati Rice Export Packaging Options: 1 kg to 50 kg and Private Label',
    dispatchH3: '1121 Basmati Rice Export Dispatch from Karachi Port and Port Qasim (FOB / CIF)',
    guideLink: {
      prefix: 'New to 1121? Read our full explainer on grain meaning, length and forms: ',
      to: '/blog/what-is-1121-basmati-rice',
      label: 'What is 1121 Basmati rice?',
    },
    siblings: [
      { to: '/products/super-kernel-basmati-rice', label: 'Super Kernel Basmati Rice' },
      { to: '/products/super-basmati-rice', label: 'Super Basmati Rice' },
      { to: '/products/pk-385-basmati-rice', label: 'PK-385 Basmati Rice' },
      { to: '/products/basmati-1509-rice', label: 'Basmati 1509 Rice' },
    ],
    faqHeading: 'Frequently Asked Questions About 1121 Basmati Rice',
    priceFaqQ: 'What is the price of 1121 basmati rice in Pakistan?',
    faqs: [
      {
        q: 'What is 1121 basmati rice?',
        a: '1121 Basmati Rice (Kainat) is an extra-long grain aromatic Basmati grown in the fertile Himalayan-fed river basins of Punjab and upper Sindh. Each slender grain expands up to 2.5 times its raw length when cooked, without splitting or sticking.',
      },
      {
        q: 'What is the grain length of 1121 basmati rice?',
        a: 'The raw grain averages 8.35 to 8.4 mm. After cooking it elongates to 20 to 22 mm.',
      },
      {
        q: 'What are the 1121 basmati rice specifications?',
        a: 'Average grain length 8.35 to 8.4 mm, moisture maximum 12.5%, broken ratio maximum 1.0% to 2.0%, purity 96% minimum, 100% optical Sortex clean, chalky grains under 2.0%, damaged or discoloured grains under 0.5% and no foreign matter.',
      },
      {
        q: 'Is 1121 basmati rice available as sella and steamed rice?',
        a: 'Yes. It is supplied as White (Raw), Parboiled (Golden and White or Creamy Sella) and Steamed rice.',
      },
      {
        q: 'How is 1121 basmati rice packed for export?',
        a: "In 1 kg, 2 kg, 5 kg and 10 kg retail pouches or non-woven zipper bags, in 20 kg, 25 kg, 40 kg and 50 kg PP or cotton sacks, or in custom private label packaging with the buyer's branding.",
      },
    ],
  },
  'super-kernel-basmati-rice': {
    metaTitle: 'Super Kernel Basmati Rice Price & Specs | Pakistan Export',
    metaDescription:
      'Super Kernel Basmati rice from Pakistan: 7.2 – 7.4 mm slender, naturally aged grain. See specification, packaging and request an FOB or CIF export quote.',
    canonicalUrl: 'https://www.modularagro.com/products/super-kernel-basmati-rice',
    whatsappText:
      'Hello%2C%20I%20would%20like%20a%20price%20quote%20for%20Super%20Kernel%20Basmati%20rice%20(FOB%20%2F%20CIF)',
    mainImageAlt:
      'Super Kernel Basmati rice from Pakistan: slender extra-long grain, 7.2 to 7.4 mm average length',
    h1: 'Super Kernel Basmati Rice from Pakistan',
    lengthPrefix: 'Super Kernel basmati rice length:',
    logisticsH2: 'Super Kernel Basmati Rice Sourcing & Export Logistics from Pakistan',
    tradeDeskH2: 'Request Super Kernel Basmati Rice Price: Commercial Export Quote',
    dossierH2: "What Is Super Kernel Basmati Rice? Pakistan's Flagship Aromatic Basmati",
    briefParagraph:
      'In brief: Super Kernel Basmati Rice has a slender, needle-shaped uncooked kernel averaging 7.2 – 7.4 mm. It is naturally aged, available as White (Raw), Parboiled (Sella) and Steamed rice, and shipped from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ) on FOB or CIF terms.',
    processingH2: 'Super Kernel Basmati Rice Types: White (Raw), Sella and Steamed',
    processingCards: {
      white: 'Super Kernel White (Raw) Basmati Rice',
      sella: 'Super Kernel Parboiled (Sella) Basmati Rice',
      steamed: 'Super Kernel Steamed Basmati Rice',
    },
    formChoicePrefix:
      'Which form to choose: White (Raw) suits buyers who want authentic fragrance and traditional fluffy tenderness. Sella, in Golden or White/Creamy colour, suits buyers who need ultra-hard kernels that resist breakage during heavy cooking. Steamed suits buyers who want maximum post-cooking length, because the high-pressure steam curing before milling locks in the starch structure. Learn how each form is made on our ',
    specH2: 'Super Kernel Basmati Rice Specification: Export Quality Parameters & Lab Standards',
    specSentence:
      'Super Kernel Basmati Rice is supplied at an average grain length of 7.2 – 7.4 mm, moisture of 12.0% maximum, a broken ratio of 1.5% to 2.0% maximum, and purity of 95% minimum, 100% optical Sortex clean, in a silky Sortex clean milling grade. The crop is naturally aged for 12 to 24 months, and fresh crop is also available.',
    tolerancesH4: 'Super Kernel Basmati Rice Quality Tolerances',
    pesticideH3: 'Pesticide-Washed & Residue-Tested Super Kernel Basmati Rice',
    pesticideSummary:
      'Each lot is 100% optical Sortex cleaned and residue-tested, with pre-shipment inspection listed through SGS or Bureau Veritas, alongside the pre-shipment quality testing our brokerage arranges.',
    characteristicsH2: 'Super Kernel Basmati Rice Key Characteristics (Verified)',
    originH2: "Super Kernel Basmati Rice Origin: Punjab's Kalar Basmati Belt",
    originParagraph:
      'Super Kernel Basmati Rice is sourced from the Punjab Kalar Basmati Belt of Pakistan, the historic Kalar basmati bowl nourished by glacier meltwaters. The rice undergoes natural curing and aging to lock in its distinct sweet floral aroma and signature slender elongation. Traditional controlled aging, naturally aged for 12 to 24 months, gives maximum elongation and fluffiness, and fresh crop is also available.',
    targetMarketsH3: 'Suitable Target Buyers & Markets for Super Kernel Basmati Rice',
    targetMarketsBody:
      'Middle East, United Kingdom, European Union, Australia, North America, and Gourmet Foodservice.',
    packagingH2: 'Super Kernel Basmati Rice Export Packaging Options: 1 kg to 50 kg and Private Label',
    dispatchH3:
      'Super Kernel Basmati Rice Export Dispatch from Karachi Port and Port Qasim (FOB / CIF)',
    guideLinks: [
      {
        prefix: 'See full pricing drivers and pack-size cost factors in our ',
        to: '/blog/super-kernel-basmati-rice-price',
        label: 'Super Kernel basmati rice price',
        suffix: ' guide, or read ',
      },
      {
        prefix: '',
        to: '/blog/super-basmati-rice-vs-basmati-rice',
        label: 'Super Basmati vs Basmati rice',
        suffix: '.',
      },
    ],
    siblingLead:
      'Super Kernel averages 7.2 – 7.4 mm raw, while 1121 Basmati averages 8.35 – 8.4 mm and Super Basmati 7.0 – 7.2 mm. Compare ',
    siblings: [
      { to: '/products/1121-basmati-rice', label: '1121 Basmati Rice' },
      { to: '/products/super-basmati-rice', label: 'Super Basmati Rice' },
      { to: '/products/pk-385-basmati-rice', label: 'PK-385 Basmati Rice' },
    ],
    howToBuyH2: 'How to Buy Super Kernel Basmati Rice from Pakistan',
    howToBuyPrefix:
      'Modular Traders and Brokerage connects international importers with licensed Basmati mills in Pakistan, with pre-shipment quality testing and FOB or CIF logistics. Send us the form, packaging, quantity and destination port for the Super Kernel Basmati Rice you need, and our Karachi trade desk will coordinate volumes, Incoterms and the supplier. For the full process, read our ',
    howToBuyLinkLabel: 'step-by-step guide to importing rice from Pakistan',
    faqHeading: 'Frequently Asked Questions About Super Kernel Basmati Rice',
    priceFaqQ: 'What is the price of Super Kernel basmati rice from Pakistan?',
    faqs: [
      {
        q: 'What is Super Kernel basmati rice?',
        a: 'Super Kernel Basmati Rice is a premium aromatic Basmati from Pakistan, grown in the Kalar basmati belt of Punjab and naturally cured and aged to lock in its sweet floral aroma and slender elongation when cooked.',
      },
      {
        q: 'What is the grain length of Super Kernel basmati rice?',
        a: 'The uncooked kernel is slender and needle-shaped, averaging 7.2 to 7.4 mm.',
      },
      {
        q: 'What are the Super Kernel basmati rice specifications?',
        a: 'Average grain length 7.2 to 7.4 mm, moisture maximum 12.0%, broken ratio maximum 1.5% to 2.0%, purity 95% minimum, 100% optical Sortex clean, silky Sortex clean milling grade, naturally aged 12 to 24 months or fresh crop. Chalky grains are under 2.0%, damaged grains under 0.5% and foreign matter is nil.',
      },
      {
        q: 'Is Super Kernel the same as 1121 basmati rice?',
        a: 'No. They are separate Basmati grades. Super Kernel averages 7.2 to 7.4 mm raw and is known for its sweet floral aroma. 1121 averages 8.35 to 8.4 mm raw and is chosen for its cooking elongation.',
      },
      {
        q: 'Is Super Kernel basmati rice available as sella and steamed rice?',
        a: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
      },
      {
        q: 'How is Super Kernel basmati rice packed for export?',
        a: 'In 1 kg, 2 kg, 5 kg and 10 kg retail packs, in 20 kg, 25 kg, 40 kg and 50 kg PP or cotton bags, or with private label branding, barcoding and multi-lingual prints.',
      },
    ],
    trailingFaq: {
      q: 'What is the minimum order for Super Kernel basmati rice?',
      a: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
    },
  },
  'super-basmati-rice': {
    metaTitle: 'Super Basmati Rice Price & Specs | Pakistan Export',
    metaDescription:
      'Super Basmati Rice from Pakistan: 7.0 – 7.2 mm aromatic grain with a nutty fragrance. See specification, packaging and request an FOB or CIF export quote.',
    canonicalUrl: 'https://www.modularagro.com/products/super-basmati-rice',
    whatsappText:
      'Hello%2C%20I%20would%20like%20a%20price%20quote%20for%20Super%20Basmati%20rice%20(FOB%20%2F%20CIF)',
    mainImageAlt:
      'Super Basmati rice from Pakistan: traditional aromatic grain, 7.0 to 7.2 mm average length',
    h1: 'Super Basmati Rice from Pakistan',
    lengthPrefix: 'Super Basmati rice length:',
    logisticsH2: 'Super Basmati Rice Sourcing & Export Logistics from Pakistan',
    tradeDeskH2: 'Request Super Basmati Rice Price: Commercial Export Quote',
    dossierH2: 'What Is Super Basmati Rice? Traditional Aromatic Pakistani Basmati',
    briefParagraph:
      'In brief: Super Basmati Rice is a traditional aromatic Basmati averaging 7.0 – 7.2 mm raw, with a natural nutty fragrance. It is supplied as White (Raw), Parboiled (Sella) and Steamed rice, and shipped from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ) on FOB or CIF terms.',
    processingH2: 'Super Basmati Rice Types: White (Raw), Sella and Steamed',
    processingCards: {
      white: 'Super Basmati White (Raw) Rice',
      sella: 'Super Basmati Parboiled (Sella) Rice',
      steamed: 'Super Basmati Steamed Rice',
    },
    formChoicePrefix:
      'Which form to choose: White (Raw) suits buyers who want authentic fragrance and traditional fluffy tenderness. Sella, in Golden or White/Creamy colour, suits buyers who need ultra-hard kernels that resist breakage during heavy cooking. Steamed suits buyers who want maximum post-cooking length, because the high-pressure steam curing before milling locks in the starch structure. Learn how each form is made on our ',
    specH2: 'Super Basmati Rice Specification: Export Quality Parameters & Lab Standards',
    specSentence:
      'Super Basmati Rice is supplied at an average grain length of 7.0 – 7.2 mm, moisture of 12.5% maximum, a broken ratio of 2.0% maximum and purity of 95% minimum, in a silky Sortex clean milling grade, from the 2025 / 2026 harvest.',
    tolerancesH4: 'Super Basmati Rice Quality Tolerances',
    pesticideH3: 'Pesticide-Washed & Residue-Tested Super Basmati Rice',
    pesticideSummary:
      'Each lot is 100% optical Sortex cleaned and residue-tested, with pre-shipment inspection listed through SGS or Bureau Veritas, alongside the pre-shipment quality testing our brokerage arranges.',
    characteristicsH2: 'Super Basmati Rice Key Characteristics (Verified)',
    originH2: 'Super Basmati Rice Origin: Punjab Basmati Bowl, Pakistan',
    originParagraph:
      'Super Basmati Rice is sourced from the Punjab Basmati Bowl of Pakistan. It is an authentic heritage Pakistani Basmati cultivar, a traditional aromatic with delicate grain texture. Its natural nutty fragrance and delicate palate feel, together with dependable elongation and a separate grain texture, are why it is a household favorite across international ethnic and culinary markets.',
    packagingH2: 'Super Basmati Rice Export Packaging Options: 5 kg to 50 kg Export Bags',
    dispatchH3:
      'Super Basmati Rice Export Dispatch from Karachi Port and Port Qasim (FOB / CIF)',
    compareHeadingH3: 'Comparing Basmati Grades?',
    siblingLead: 'Super Basmati averages 7.0 – 7.2 mm raw. Compare ',
    siblings: [
      { to: '/products/super-kernel-basmati-rice', label: 'Super Kernel Basmati Rice', note: ' (7.2 – 7.4 mm)' },
      { to: '/products/1121-basmati-rice', label: '1121 Basmati Rice', note: ' (8.35 – 8.4 mm)' },
      { to: '/products/pk-385-basmati-rice', label: 'PK-385 Basmati Rice', note: ' (6.8 – 7.0 mm)' },
    ],
    guideLinks: [
      {
        prefix: 'For how export prices are set, read ',
        to: '/blog/super-kernel-basmati-rice-price',
        label: 'what sets the export price',
        suffix: ', or compare varieties in ',
      },
      {
        prefix: '',
        to: '/blog/super-basmati-rice-vs-basmati-rice',
        label: 'Super Basmati vs Basmati rice',
        suffix: '.',
      },
    ],
    howToBuyH2: 'How to Buy Super Basmati Rice from Pakistan',
    howToBuyPrefix:
      'Modular Traders and Brokerage connects international importers with licensed Basmati mills in Pakistan, with pre-shipment quality testing and FOB or CIF logistics. Send us the form, packaging, quantity and destination port for the Super Basmati Rice you need, and our Karachi trade desk will coordinate volumes, Incoterms and the supplier. For the full process, read our ',
    howToBuyLinkLabel: 'step-by-step guide to importing rice from Pakistan',
    faqHeading: 'Frequently Asked Questions About Super Basmati Rice',
    priceFaqQ: 'What is the price of Super Basmati rice from Pakistan?',
    faqs: [
      {
        q: 'What is Super Basmati rice?',
        a: 'Super Basmati Rice is a traditional heritage aromatic Basmati cultivar from the Punjab Basmati Bowl of Pakistan, known for its natural nutty fragrance, delicate grain tenderness and dependable elongation.',
      },
      {
        q: 'What is the grain length of Super Basmati rice?',
        a: 'The raw grain averages 7.0 to 7.2 mm.',
      },
      {
        q: 'What are the Super Basmati rice specifications?',
        a: 'Average grain length 7.0 to 7.2 mm, moisture maximum 12.5%, broken ratio maximum 2.0%, purity 95% minimum, silky Sortex clean milling grade. Chalky grains are under 2.5% and damaged grains under 0.5%.',
      },
      {
        q: 'Is Super Basmati the same as Super Kernel basmati rice?',
        a: 'No. They are separate Basmati grades. Super Basmati averages 7.0 to 7.2 mm raw and has a natural nutty fragrance with delicate tenderness. Super Kernel averages 7.2 to 7.4 mm raw and is known for its sweet floral aroma.',
      },
      {
        q: 'Is Super Basmati rice available as sella and steamed rice?',
        a: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
      },
      {
        q: 'How is Super Basmati rice packed for export?',
        a: "In 5 kg, 10 kg, 20 kg, 25 kg and 50 kg export bags, or in custom packaging made to the buyer's specifications.",
      },
    ],
    trailingFaq: {
      q: 'What is the minimum order for Super Basmati rice?',
      a: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
    },
  },
  'pk-385-basmati-rice': {
    metaTitle: 'PK-385 Basmati Rice Price & Specs | Pakistan Export',
    metaDescription:
      'PK-385 Basmati rice from Pakistan: 6.8 – 7.0 mm classic Punjab grain that resists breaking. See specification, packaging and request an FOB or CIF quote.',
    canonicalUrl: 'https://www.modularagro.com/products/pk-385-basmati-rice',
    whatsappText:
      'Hello%2C%20I%20would%20like%20a%20price%20quote%20for%20PK-385%20Basmati%20rice%20(FOB%20%2F%20CIF)',
    mainImageAlt:
      'PK-385 Basmati rice from Pakistan: classic Punjab Basmati, 6.8 to 7.0 mm average length',
    h1: 'PK-385 Basmati Rice from Pakistan',
    lengthPrefix: 'PK-385 basmati rice length:',
    logisticsH2: 'PK-385 Basmati Rice Sourcing & Export Logistics from Pakistan',
    tradeDeskH2: 'Request PK-385 Basmati Rice Price: Commercial Export Quote',
    dossierH2: 'What Is PK-385 Basmati Rice? Classic Punjab Basmati for Heavy Cooking',
    briefParagraph:
      'In brief: PK-385 Basmati Rice, also written PK 385 and known as Basmati 385, is a classic Punjab Basmati averaging 6.8 – 7.0 mm raw. It is supplied as White (Raw), Parboiled (Sella) and Steamed rice, and shipped from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ) on FOB or CIF terms.',
    processingH2: 'PK-385 Basmati Rice Types: White (Raw), Sella and Steamed',
    processingCards: {
      white: 'PK-385 White (Raw) Basmati Rice',
      sella: 'PK-385 Parboiled (Sella) Basmati Rice',
      steamed: 'PK-385 Steamed Basmati Rice',
    },
    formChoicePrefix:
      'Which form to choose: White (Raw) suits buyers who want authentic fragrance and traditional fluffy tenderness. Sella, in Golden or White/Creamy colour, suits buyers who need ultra-hard kernels that resist breakage during heavy cooking, which fits the hearty grain body of PK-385. Steamed suits buyers who want maximum post-cooking length, because the high-pressure steam curing before milling locks in the starch structure. Learn how each form is made on our ',
    specH2: 'PK-385 Basmati Rice Specification: Export Quality Parameters & Lab Standards',
    specSentence:
      'PK-385 Basmati Rice is supplied at an average grain length of 6.8 – 7.0 mm, moisture of 12.5% maximum, a broken ratio of 2.0% maximum and purity of 95% minimum, in a silky Sortex clean milling grade, from the 2025 / 2026 harvest.',
    tolerancesH4: 'PK-385 Basmati Rice Quality Tolerances',
    pesticideH3: 'Pesticide-Washed & Residue-Tested PK-385 Basmati Rice',
    pesticideSummary:
      'Each lot is multi-stage Sortex cleaned and residue-tested, with pre-shipment inspection listed through SGS or Bureau Veritas, alongside the pre-shipment quality testing our brokerage arranges.',
    characteristicsH2: 'PK-385 Basmati Rice Key Characteristics (Verified)',
    whyBuyersH2: 'Why Buyers Choose PK-385 Basmati Rice',
    whyBuyersParagraph:
      'PK-385 Basmati Rice is widely favored by restaurant chains, caterers and bulk retail packers. Its hearty grain body maintains its structure under heavy steam cooking and resists breaking during prolonged cooking, and it offers cost-effective premium aromatic sourcing for buyers who need volume without giving up the Basmati fragrance.',
    originH2: 'PK-385 Basmati Rice Origin: Punjab, Pakistan',
    originBeforeTdap:
      "PK-385 Basmati Rice is sourced from the Punjab agricultural belts of Pakistan, where it is cultivated in the fertile soils of Punjab. It is a historic Punjab aromatic strain and one of the foundational commercial Basmati strains of Pakistan. Pakistan's official Basmati variety list, published by ",
    originAfterTdap:
      ', records it as Basmati 385, approved in 1985 and developed by the Rice Research Institute, Kala Shah Kaku.',
    packagingH2: 'PK-385 Basmati Rice Export Packaging Options: 10 kg to 50 kg Sacks and Private Label',
    dispatchH3: 'PK-385 Basmati Rice Export Dispatch from Karachi Port and Port Qasim (FOB / CIF)',
    compareHeadingH3: 'Comparing Basmati Grades?',
    siblingLead: 'PK-385 averages 6.8 – 7.0 mm raw. Compare ',
    siblings: [
      { to: '/products/super-basmati-rice', label: 'Super Basmati Rice', note: ' (7.0 – 7.2 mm)' },
      { to: '/products/super-kernel-basmati-rice', label: 'Super Kernel Basmati Rice', note: ' (7.2 – 7.4 mm)' },
      { to: '/products/1121-basmati-rice', label: '1121 Basmati Rice', note: ' (8.35 – 8.4 mm)' },
    ],
    guideLinks: [
      {
        prefix: 'To see how Basmati compares with non-Basmati rice, read our guide to the ',
        to: '/blog/super-basmati-rice-vs-basmati-rice',
        label: 'difference between Super Basmati and Basmati rice',
        suffix: ', or see ',
      },
      {
        prefix: '',
        to: '/blog/which-basmati-rice-is-best',
        label: 'which Basmati rice is best',
        suffix: '.',
      },
    ],
    howToBuyH2: 'How to Buy PK-385 Basmati Rice from Pakistan',
    howToBuyPrefix:
      'Modular Traders and Brokerage connects international importers with licensed Basmati mills in Pakistan, with pre-shipment quality testing and FOB or CIF logistics. Send us the form, packaging, quantity and destination port for the PK-385 Basmati Rice you need, and our Karachi trade desk will coordinate volumes, Incoterms and the supplier. To understand what shapes a quote, read ',
    howToBuyPriceLinkLabel: 'what sets the export price',
    howToBuyMiddle: ', and for the full process read our step-by-step ',
    howToBuyLinkLabel: 'guide to importing rice from Pakistan',
    faqHeading: 'Frequently Asked Questions About PK-385 Basmati Rice',
    priceFaqQ: 'What is the price of PK-385 basmati rice from Pakistan?',
    faqs: [
      {
        q: 'What is PK-385 basmati rice?',
        a: 'PK-385 Basmati Rice, also written PK 385 and known as Basmati 385, is a classic Punjab Basmati from Pakistan. It is one of the foundational commercial Basmati strains of Pakistan, with a pronounced aromatic profile and a hearty kernel that resists breaking during prolonged cooking.',
      },
      {
        q: 'What is the grain length of PK-385 basmati rice?',
        a: 'The raw grain averages 6.8 to 7.0 mm.',
      },
      {
        q: 'What are the PK-385 basmati rice specifications?',
        a: 'Average grain length 6.8 to 7.0 mm, moisture maximum 12.5%, broken ratio maximum 2.0%, purity 95% minimum, silky Sortex clean milling grade. Chalky grains are under 2.5% and damaged grains under 0.5%.',
      },
      {
        q: 'Which basmati rice is best for heavy cooking?',
        a: 'PK-385 is chosen for heavy cooking because its hearty grain body maintains its structure under heavy steam cooking. Sella (parboiled) adds ultra-hard kernels that resist breakage. For a longer grain, see Super Kernel (7.2 to 7.4 mm) or 1121 (8.35 to 8.4 mm).',
      },
      {
        q: 'What is the difference between basmati rice and normal rice?',
        a: 'On our list of Pakistani export varieties, Basmati varieties average 6.8 to 8.4 mm raw and are the aromatic range, while the non-Basmati long grain varieties average 6.0 to 6.8 mm. PK-385 is the shortest of our Basmati grades at 6.8 to 7.0 mm.',
      },
      {
        q: 'Is PK-385 available as sella and steamed rice?',
        a: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
      },
      {
        q: 'How is PK-385 basmati rice packed for export?',
        a: 'In 10 kg, 20 kg, 25 kg and 50 kg PP or jute sacks, or with private label branding and bulk packaging.',
      },
    ],
    trailingFaq: {
      q: 'What is the minimum order for PK-385 basmati rice?',
      a: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
    },
  },
};

const linkClass =
  'text-[#155437] font-semibold underline decoration-[#B8860B] underline-offset-4 hover:text-[#072B1F]';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { product, loading } = useProductBySlug(slug);
  const enhancement = product ? VARIETY_ENHANCEMENTS[product.slug] : null;

  useEffect(() => {
    if (!product) return;
    if (enhancement) {
      document.title = enhancement.metaTitle;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', enhancement.metaDescription);
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute('href', enhancement.canonicalUrl);
    } else {
      document.title = `${product.name} | Rice Sourcing from Pakistan | Modular Traders`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl && product.shortDescription) descEl.setAttribute('content', product.shortDescription);
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl && product.slug) {
        canonicalEl.setAttribute('href', `https://www.modularagro.com/products/${product.slug}`);
      }
    }
  }, [product, enhancement]);

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] flex items-center justify-center text-[#072B1F] font-mono text-sm">
        Retrieving verified commodity specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-sans text-3xl font-extrabold text-[#072B1F] mb-3">Item Not Found</h2>
        <p className="text-slate-600 mb-6 text-sm max-w-md">
          The requested rice variety or brokerage listing could not be found. Please browse our complete catalog.
        </p>
        <Link
          to="/products"
          className="bg-[#072B1F] text-[#CFA744] hover:text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition"
        >
          View All Products &amp; Services
        </Link>
      </div>
    );
  }

  const quotePath = `/contact?product=${product.slug}`;
  const whatsappUrl = enhancement
    ? `https://wa.me/${siteConfig.contact.phones.whatsappClean}?text=${enhancement.whatsappText}`
    : `https://wa.me/${siteConfig.contact.phones.whatsappClean}?text=${encodeURIComponent(
        `Hello Modular Traders and Brokerage, I would like a price quote for ${product.name} (FOB / CIF).`
      )}`;
  const mainImageAlt = enhancement ? enhancement.mainImageAlt : product.imageAlt || product.name;

  return (
    <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 bg-[#FAF8F3] min-h-screen text-slate-800">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-[#D5E5DC] py-3.5 mb-6 sm:mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <Link to="/" className="hover:text-[#072B1F] transition font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-[#072B1F] transition font-medium">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#072B1F] font-bold truncate max-w-[200px] xs:max-w-xs">{product.name}</span>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-1.5 text-[#072B1F] hover:text-[#155437] font-bold text-xs transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Products
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {enhancement && (
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#072B1F] tracking-tight mb-5 sm:mb-6">
            {enhancement.h1}
          </h1>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Imagery & Core Logistics */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#072B1F] border border-[#D5E5DC] shadow-md">
              <img
                src={product.image}
                alt={mainImageAlt}
                width={800}
                height={597}
                className="w-full h-[260px] xs:h-[320px] sm:h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex flex-wrap gap-2">
                <span className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-sm">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#CFA744] text-[#072B1F] shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 text-white">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono">
                  <span>
                    {product.isService
                      ? 'Brokerage Hub: Karachi'
                      : enhancement
                      ? `${enhancement.lengthPrefix} ${product.grainLength}`
                      : `Avg Grain: ${product.grainLength}`}
                  </span>
                  <span className="text-[#EADBBD] font-bold">Cultivating Trust</span>
                </div>
              </div>
            </div>

            {/* Origin & Port Details Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#D5E5DC] shadow-sm space-y-3.5 sm:space-y-4">
              <h2 className="font-sans text-sm font-bold text-[#072B1F] uppercase tracking-wider border-b border-[#D5E5DC] pb-3 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#155437]" />
                <span>
                  {enhancement ? enhancement.logisticsH2 : 'Trade & Sourcing Logistics'}
                </span>
              </h2>

              <dl className="space-y-3.5 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Sourcing Origin:</dt>
                    <dd>{product.origin}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ship className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Export Dispatch Seaports:</dt>
                    <dd>{product.dispatchPorts}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#155437] mt-0.5 flex-shrink-0" />
                  <div>
                    <dt className="font-bold text-slate-900">Commercial Positioning:</dt>
                    <dd>{product.tagline}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Quick Inquiry CTA Widget */}
            <div className="rounded-3xl bg-[#072B1F] p-6 text-white border border-[#155437] shadow-md space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#CFA744] font-bold">
                <FileText className="w-4 h-4" /> Direct Trade Desk Inquiry
              </div>
              <h2 className="font-sans text-xl font-bold text-white">
                {product.isService
                  ? 'Discuss Sourcing & Brokerage'
                  : enhancement
                  ? enhancement.tradeDeskH2
                  : 'Request Commercial Export Quote'}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Connect directly with our Karachi headquarters for customized volume discussions, Incoterms (FOB / CIF), and supplier coordination.
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  to={quotePath}
                  className="w-full bg-[#CFA744] hover:bg-[#b89336] text-[#072B1F] font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 transition"
                >
                  <span>
                    Request a Quote<span className="sr-only"> for {product.name}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#072B1F]" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 py-3 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition"
                >
                  <MessageSquare className="w-4 h-4 text-[#CFA744]" />
                  <span>
                    Chat With Us on WhatsApp<span className="sr-only"> for {product.name}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Product / Service Profile */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-[#155437] block mb-2">
                {product.category} &bull; Product Dossier
              </span>
              {enhancement ? (
                <h2 className="font-sans text-xl sm:text-3xl font-extrabold text-[#072B1F] mb-3">
                  {enhancement.dossierH2}
                </h2>
              ) : (
                <h1 className="font-sans text-2xl sm:text-4xl font-extrabold text-[#072B1F] mb-3">
                  {product.name}
                </h1>
              )}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 font-sans">
                {product.fullDescription}
              </p>
              {enhancement?.briefParagraph && (
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6 font-sans bg-[#FAF8F3] border border-[#D5E5DC] rounded-2xl p-4">
                  {enhancement.briefParagraph}
                </p>
              )}

              {/* Tagline highlight */}
              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#EADBBD] text-xs text-[#072B1F] flex items-center gap-3">
                <BadgeCheck className="w-5 h-5 text-[#CFA744] flex-shrink-0" />
                <span className="font-semibold italic">&ldquo;{product.tagline}&rdquo;</span>
              </div>
            </div>

            {/* Available Processing Types */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#D5E5DC]">
                <Wheat className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                  {enhancement ? enhancement.processingH2 : 'Available Processing Types'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                This variety is processed and supplied across three core industrial processing forms to meet specific culinary and commercial requirements:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white text-[#072B1F] border border-slate-200 mb-2">
                      Raw Milled
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {enhancement ? enhancement.processingCards.white : 'White (Raw)'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Naturally milled, silky polished white rice preserving authentic fragrance and traditional fluffy tenderness.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#EAF5EF] text-[#155437] border border-[#BDE3CF] mb-2">
                      Hydro-Cured
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {enhancement ? enhancement.processingCards.sella : 'Parboiled (Sella)'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Hydro-thermally steam-cured (Golden &amp; White/Creamy Sella) with ultra-hard kernels that resist breakage during heavy cooking.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D5E5DC] flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FAF0D9] text-[#8B6508] border border-[#EADBBD] mb-2">
                      Steam Cured
                    </span>
                    <h3 className="font-sans text-sm font-bold text-[#072B1F] mb-1">
                      {enhancement ? enhancement.processingCards.steamed : 'Steamed'}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      High-pressure steam-cured before milling to lock in starch structure and deliver maximum post-cooking length.
                    </p>
                  </div>
                </div>
              </div>

              {enhancement?.formChoicePrefix && (
                <p className="text-xs text-slate-600 leading-relaxed mt-4">
                  {enhancement.formChoicePrefix}
                  <Link to="/processing" className={linkClass}>
                    processing range page
                  </Link>
                  .
                </p>
              )}
            </div>

            {/* Export Quality Parameters Table */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 sm:mb-4 pb-2.5 sm:pb-3 border-b border-[#D5E5DC]">
                <FileText className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                  {enhancement ? enhancement.specH2 : 'Export Quality Parameters & Lab Standards'}
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-3 sm:mb-4">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FAF8F3] border-b border-slate-200 text-[#072B1F]">
                      <th className="py-2.5 px-3.5 font-sans font-bold uppercase tracking-wider text-[10px]">
                        Parameter
                      </th>
                      <th className="py-2.5 px-3.5 font-sans font-bold uppercase tracking-wider text-[10px]">
                        Specification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono">
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Avg. Grain Length</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#072B1F]">
                        {product.grainLength || 'Standard Export'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Moisture Content</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.moisture || 'Max 12.5%'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Broken Ratio</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.brokenRatio || 'Max 2.0%'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Purity &amp; Sortex</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.purity || '95% Min, Sortex'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Crop Year / Harvest</td>
                      <td className="py-2.5 px-3.5 font-bold text-slate-800">
                        {product.cropYear || 'Fresh 2025/26'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 text-slate-500 font-sans">Milling Grade</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#155437]">Silky Sortex Clean</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {enhancement?.specSentence && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 sm:mb-4">
                  {enhancement.specSentence}
                </p>
              )}

              {product.exportQuality && (
                <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <h4 className="text-slate-900 font-bold mb-0.5 sm:mb-1">
                    {enhancement ? enhancement.tolerancesH4 : 'Quality Tolerances:'}
                  </h4>
                  <span className="text-[11px] sm:text-xs">{product.exportQuality}</span>
                </div>
              )}
            </div>

            {/* Pesticide Wash & Food Safety Assurance Card */}
            <div className="bg-[#EAF5EF] rounded-3xl p-6 sm:p-8 border border-[#BDE3CF] shadow-xs space-y-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#155437]" />
                <h3 className="font-sans text-lg font-bold text-[#072B1F]">
                  {enhancement
                    ? enhancement.pesticideH3
                    : 'Pesticide-Washed & Residue-Tested Processing'}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {product.pesticideWash ||
                  'All rice consignments undergo high-pressure hygienic water polishing, double-stage optical color sorting, and verified laboratory testing to ensure zero chemical taints and full compliance with international Maximum Residue Limits (MRL) for the European Union, GCC, and US FDA standards.'}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-bold text-[#155437]">
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; 100% Optical Sortex Cleaned
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; EU / GCC / FDA{' '}
                  {enhancement ? (
                    <a
                      href="https://food.ec.europa.eu/plants/pesticides/eu-pesticides-database_en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#B8860B] underline-offset-2 hover:text-[#072B1F]"
                    >
                      MRL
                    </a>
                  ) : (
                    'MRL'
                  )}{' '}
                  Compliant
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#BDE3CF] shadow-2xs">
                  &bull; Pre-Shipment Inspection (SGS / Bureau Veritas)
                </span>
              </div>

              {enhancement?.pesticideSummary && (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1">
                  {enhancement.pesticideSummary}
                </p>
              )}
            </div>

            {/* Key Verified Characteristics */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#D5E5DC]">
                  <ShieldCheck className="w-5 h-5 text-[#155437]" />
                  <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                    {enhancement ? enhancement.characteristicsH2 : 'Key Characteristics (Verified)'}
                  </h2>
                </div>

                <div className="space-y-3">
                  {(product.characteristics || []).map((char, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#155437] flex-shrink-0 mt-0.5" />
                      <span>{char}</span>
                    </div>
                  ))}
                </div>
              </div>

              {enhancement?.whyBuyersH2 && (
                <div className="pt-4 border-t border-[#D5E5DC] space-y-1.5">
                  <h2 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                    {enhancement.whyBuyersH2}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {enhancement.whyBuyersParagraph}
                  </p>
                </div>
              )}

              {enhancement?.originH2 && (
                <div className="pt-4 border-t border-[#D5E5DC] space-y-1.5">
                  <h2 className="font-sans text-base sm:text-lg font-bold text-[#072B1F]">
                    {enhancement.originH2}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {enhancement.originBeforeTdap ? (
                      <>
                        {enhancement.originBeforeTdap}
                        <a
                          href="https://tdap.gov.pk/wp-content/uploads/2024/03/Final-Book-of-sepecification-of-Basmati-Rice.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          TDAP
                        </a>
                        {enhancement.originAfterTdap}
                      </>
                    ) : (
                      enhancement.originParagraph
                    )}
                  </p>
                </div>
              )}

              {enhancement?.targetMarketsH3 && (
                <div className="pt-4 border-t border-[#D5E5DC] space-y-1.5">
                  <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                    {enhancement.targetMarketsH3}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {enhancement.targetMarketsBody}
                  </p>
                </div>
              )}
            </div>

            {/* Packaging & Logistics Configurations */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#D5E5DC]">
                <Package className="w-5 h-5 text-[#155437]" />
                <h2 className="font-sans text-lg font-bold text-[#072B1F]">
                  {product.isService
                    ? 'Trade Coordination Formats'
                    : enhancement
                    ? enhancement.packagingH2
                    : 'Export Packaging Options'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {(product.packagingOptions || []).map((pkg, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl border border-[#D5E5DC] bg-[#FAF8F3] flex items-center gap-3 text-xs text-slate-800 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#155437] flex-shrink-0" />
                    <span>{pkg}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#EAF5EF] border border-[#BDE3CF] text-xs text-[#072B1F] flex items-start gap-3">
                <Globe2 className="w-5 h-5 text-[#155437] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold block mb-0.5">
                    {enhancement ? enhancement.dispatchH3 : 'International Export Dispatch:'}
                  </h3>
                  <p className="text-slate-700">
                    Shipments coordinated directly from Karachi Port (KPT) and Port Muhammad Bin Qasim (PQ) under
                    transparent commercial terms (
                    {enhancement ? (
                      <a
                        href="https://iccwbo.org/business-solutions/incoterms-rules/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        FOB / CIF
                      </a>
                    ) : (
                      'FOB / CIF'
                    )}
                    ) tailored to buyer destinations worldwide.
                  </p>
                </div>
              </div>
            </div>

            {enhancement && (
              <div className="bg-[#FAF8F3] rounded-3xl p-5 sm:p-6 border border-[#E5D3A8] space-y-3">
                {enhancement.compareHeadingH3 ? (
                  <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                    {enhancement.compareHeadingH3}
                  </h3>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs sm:text-sm text-slate-700">
                      <strong className="text-[#072B1F] block mb-0.5">Comparing Flagship Basmati Grades?</strong>
                      <span>Compare raw length, aroma, cooked elongation, forms and export markets in our buyer guide.</span>
                    </div>
                    <Link
                      to="/blog/super-kernel-vs-1121-basmati-rice"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#155437] hover:text-[#072B1F] underline decoration-[#CFA744] underline-offset-4 shrink-0"
                    >
                      <span>Super Kernel vs 1121 Basmati</span>
                      <ArrowUpRight className="w-4 h-4 text-[#B8860B]" />
                    </Link>
                  </div>
                )}

                <div
                  className={`${enhancement.compareHeadingH3 ? '' : 'pt-3 border-t border-[#E5D3A8]/60 '}text-xs sm:text-sm text-slate-700 space-y-2`}
                >
                  <p>
                    {enhancement.siblingLead || 'Also compare '}
                    {enhancement.siblings.map((sib, sIdx) => (
                      <React.Fragment key={sib.to}>
                        {sIdx > 0 && (sIdx === enhancement.siblings.length - 1 ? (enhancement.compareHeadingH3 ? ' or ' : ' and ') : ', ')}
                        <Link to={sib.to} className={linkClass}>
                          {sib.label}
                        </Link>
                        {sib.note || ''}
                      </React.Fragment>
                    ))}
                    {enhancement.siblingLead ? ', or see all ' : ', or see all '}
                    <Link to="/products" className={linkClass}>
                      12 rice varieties
                    </Link>
                    .
                  </p>
                  {enhancement.guideLink && (
                    <p>
                      {enhancement.guideLink.prefix}
                      <Link
                        to={enhancement.guideLink.to}
                        className="font-bold text-[#155437] hover:text-[#072B1F] underline decoration-[#CFA744] underline-offset-4"
                      >
                        {enhancement.guideLink.label}
                      </Link>
                      {enhancement.guideLink.suffix || ''}
                    </p>
                  )}
                  {enhancement.guideLinks && (
                    <p>
                      {enhancement.guideLinks.map((gl) => (
                        <React.Fragment key={gl.to}>
                          {gl.prefix}
                          <Link
                            to={gl.to}
                            className="font-bold text-[#155437] hover:text-[#072B1F] underline decoration-[#CFA744] underline-offset-4"
                          >
                            {gl.label}
                          </Link>
                          {gl.suffix || ''}
                        </React.Fragment>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            )}

            {enhancement?.howToBuyH2 && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm space-y-3">
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
                  {enhancement.howToBuyH2}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {enhancement.howToBuyPrefix}
                  {enhancement.howToBuyPriceLinkLabel && (
                    <>
                      <Link to="/blog/super-kernel-basmati-rice-price" className={linkClass}>
                        {enhancement.howToBuyPriceLinkLabel}
                      </Link>
                      {enhancement.howToBuyMiddle}
                    </>
                  )}
                  <Link to="/blog/how-to-import-rice-from-pakistan" className={linkClass}>
                    {enhancement.howToBuyLinkLabel}
                  </Link>
                  .
                </p>
              </section>
            )}

            {enhancement && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D5E5DC] shadow-sm space-y-5">
                <h2 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F]">
                  {enhancement.faqHeading}
                </h2>

                <div className="space-y-4">
                  {enhancement.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5"
                    >
                      <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                        {faq.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}

                  <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5">
                    <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                      {enhancement.priceFaqQ}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      The export price depends on the processing form, packaging, quantity and trade terms (FOB or
                      CIF). Send your requirement through the{' '}
                      <Link to={quotePath} className={linkClass}>
                        quote form
                      </Link>{' '}
                      or{' '}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        WhatsApp
                      </a>{' '}
                      and our trade desk will reply with a quote.
                    </p>
                  </div>

                  {enhancement.trailingFaq && (
                    <div className="bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] p-4 sm:p-5 space-y-1.5">
                      <h3 className="font-sans text-sm sm:text-base font-bold text-[#072B1F]">
                        {enhancement.trailingFaq.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {enhancement.trailingFaq.a}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Bottom Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <Link
                to={quotePath}
                className="w-full sm:flex-1 bg-[#072B1F] hover:bg-[#155437] text-[#CFA744] hover:text-white font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-xs uppercase tracking-widest shadow-md flex items-center justify-center gap-2 transition"
              >
                <span>
                  Request a Quote<span className="sr-only"> for {product.name}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#CFA744]" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#072B1F] border border-[#D5E5DC] px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#155437]" />
                <span>
                  Chat on WhatsApp<span className="sr-only"> for {product.name}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
