import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';
import { initialProducts } from './data/products';
import { blogPosts } from './data/blogs';

/**
 * Render the React application to an HTML string for a given URL path.
 * Used at build time by scripts/prerender.mjs.
 */
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </React.StrictMode>
  );
}

/**
 * Return all static public routes and route-level metadata to prerender.
 */
export function getPrerenderRoutes() {
  const staticRoutes = [
    {
      path: '/',
      title: 'Pakistan Rice Brokers & Exporters | Basmati & Non-Basmati Rice',
      description:
        'Pakistan rice brokers and exporters for international importers. Modular Traders & Brokerage sources Basmati and non-Basmati rice from licensed mills, FOB and CIF. Quotes within one business hour.',
      canonical: 'https://www.modularagro.com/',
    },
    {
      path: '/about',
      title: 'About Modular Traders and Brokerage | Rice Brokers in Pakistan',
      description:
        'Learn about Modular Traders and Brokerage, a Karachi-based rice trading and brokerage desk connecting international buyers with established mills across Punjab and Sindh.',
      canonical: 'https://www.modularagro.com/about',
    },
    {
      path: '/products',
      title: 'Pakistan Rice Varieties: Basmati & Non-Basmati Export Grades',
      description:
        'Browse 12 verified Pakistani rice varieties: 1121, Super Kernel, Super Basmati, PK-385, PK-515, 1692, 1718, 1509, IRRI-6, IRRI-9, PK-386 and KS-282. Request a quote from Pakistan rice brokers.',
      canonical: 'https://www.modularagro.com/products',
      ogType: 'website',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.modularagro.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Rice Varieties',
                item: 'https://www.modularagro.com/products',
              },
            ],
          },
          {
            '@type': 'ItemList',
            name: 'Pakistani Basmati and Non-Basmati Rice Varieties',
            numberOfItems: 12,
            itemListElement: initialProducts
              .filter((p) => !p.isService && p.active !== false && p.slug)
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((p, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: p.name,
                url: `https://www.modularagro.com/products/${p.slug}`,
              })),
          },
        ],
      },
    },
    {
      path: '/processing',
      title: 'Pakistan Rice Processing: Sella, Steam & White Rice',
      description:
        'Pakistan rice processing for importers: White (raw milled), Steam and Golden or White Sella rice, polish levels and Sortex cleaning. Request a quote.',
      canonical: 'https://www.modularagro.com/processing',
      ogType: 'website',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.modularagro.com/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Rice Processing Range',
                item: 'https://www.modularagro.com/processing',
              },
            ],
          },
          {
            '@type': 'WebPage',
            name: 'Pakistan Rice Processing: Sella, Steam & White Rice',
            description:
              'Pakistan rice processing for importers: White (raw milled), Steam and Golden or White Sella rice, polish levels and Sortex cleaning. Request a quote.',
            url: 'https://www.modularagro.com/processing',
            isPartOf: {
              '@type': 'WebSite',
              name: 'Modular Traders and Brokerage',
              url: 'https://www.modularagro.com/',
            },
          },
        ],
      },
    },
    {
      path: '/team',
      title: 'Leadership & Brokerage Desk | Modular Traders and Brokerage',
      description:
        'Meet the Karachi-based rice brokerage and trade coordination team at Modular Traders and Brokerage.',
      canonical: 'https://www.modularagro.com/team',
    },
    {
      path: '/blog',
      title: 'Blogs | Modular Traders and Brokerage',
      description:
        'Articles, industry notes, and buyer stories from our Karachi brokerage desk exploring Pakistani Basmati and non-Basmati rice sourcing and international trade.',
      canonical: 'https://www.modularagro.com/blog',
    },
    {
      path: '/contact',
      title: 'Contact Modular Traders | Rice Sourcing Enquiry in Pakistan',
      description:
        'Send a rice sourcing enquiry to Modular Traders and Brokerage in Karachi with your required variety, processing form, specification, quantity, and destination port.',
      canonical: 'https://www.modularagro.com/contact',
    },
  ];

  const blogRoutes = blogPosts.map((post) => {
    const base = {
      path: post.url,
      title: post.metaTitle,
      description: post.metaDescription,
      canonical: `https://www.modularagro.com${post.url}`,
      ogType: post.ogType || 'article',
      ogImage: post.ogImage || `https://www.modularagro.com${post.coverImage}`,
    };

    if (
      post.slug === 'how-to-import-rice-from-pakistan' ||
      post.slug === 'super-kernel-vs-1121-basmati-rice' ||
      post.slug === 'basmati-vs-jasmine-rice' ||
      post.slug === 'top-rice-exporting-countries' ||
      post.slug === 'is-basmati-rice-indian-or-pakistani' ||
      post.slug === 'what-is-1121-basmati-rice' ||
      post.slug === 'super-kernel-basmati-rice-price' ||
      post.slug === 'super-basmati-rice-vs-basmati-rice' ||
      post.slug === 'which-basmati-rice-is-best'
    ) {
      const faqItems = (post.faqs || []).map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      }));

      if (post.slug === 'how-to-import-rice-from-pakistan') {
        faqItems.push({
          '@type': 'Question',
          name: 'How do I get a price quote for Pakistani rice?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Send the rice variety, processing form, packaging, quantity and destination port through our quote form or email info@modularagro.com. We respond within one business hour.',
          },
        });
      }

      const articleSchema =
        post.slug === 'how-to-import-rice-from-pakistan'
          ? {
              '@type': 'Article',
              headline: post.title,
              description: post.metaDescription,
              image: base.ogImage,
              datePublished: post.publishedAt,
              dateModified: post.publishedAt,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': base.canonical,
              },
              author: {
                '@type': 'Organization',
                '@id': 'https://www.modularagro.com/#org',
                name: 'Modular Traders and Brokerage',
              },
              publisher: {
                '@type': 'Organization',
                '@id': 'https://www.modularagro.com/#org',
                name: 'Modular Traders and Brokerage',
              },
            }
          : {
              '@type': 'Article',
              headline: post.title,
              description: post.metaDescription,
              mainEntityOfPage: base.canonical,
              image: base.ogImage,
              datePublished: post.publishedAt,
              dateModified: post.publishedAt,
              author: {
                '@type': 'Organization',
                name: 'Modular Traders and Brokerage',
              },
              publisher: {
                '@type': 'Organization',
                name: 'Modular Traders and Brokerage',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.modularagro.com/brand/logo-icon.png',
                },
              },
            };

      base.schema = {
        '@context': 'https://schema.org',
        '@graph': [
          articleSchema,
          {
            '@type': 'FAQPage',
            mainEntity: faqItems,
          },
        ],
      };
    }

    return base;
  });

  const productRoutes = initialProducts
    .filter((p) => !p.isService && p.active !== false && p.slug)
    .map((p) => {
      if (p.slug === '1121-basmati-rice') {
        const canonical = 'https://www.modularagro.com/products/1121-basmati-rice';
        const title = '1121 Basmati Rice Price & Specification | Pakistan Export';
        const description =
          '1121 Basmati rice (Kainat) from Pakistan: 8.35 – 8.4 mm raw grain, 20 – 22 mm cooked. Specification, packaging and FOB or CIF quote.';
        return {
          path: `/products/${p.slug}`,
          title,
          description,
          canonical,
          ogType: 'website',
          ogImage: 'https://www.modularagro.com/images/products/super-kernel.jpg',
          schema: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.modularagro.com/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Products',
                    item: 'https://www.modularagro.com/products',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: '1121 Basmati Rice',
                    item: canonical,
                  },
                ],
              },
              {
                '@type': 'Product',
                '@id': `${canonical}#product`,
                name: '1121 Basmati Rice',
                url: canonical,
                image: 'https://www.modularagro.com/images/products/super-kernel.jpg',
                category: 'Basmati Rice',
                description:
                  '1121 Basmati Rice (Kainat) is an extra-long grain aromatic Basmati from Pakistan. Raw grain 8.35 to 8.4 mm, elongating to 20 to 22 mm when cooked. Supplied as White (Raw), Parboiled (Sella) and Steamed rice, FOB or CIF.',
                countryOfOrigin: {
                  '@type': 'Country',
                  name: 'Pakistan',
                },
                additionalProperty: [
                  { '@type': 'PropertyValue', name: 'Average raw grain length', value: '8.35 - 8.4 mm' },
                  { '@type': 'PropertyValue', name: 'Cooked grain length', value: '20 - 22 mm' },
                  { '@type': 'PropertyValue', name: 'Moisture content', value: 'Max 12.5%' },
                  { '@type': 'PropertyValue', name: 'Broken ratio', value: 'Max 1.0% - 2.0%' },
                  {
                    '@type': 'PropertyValue',
                    name: 'Purity',
                    value: '96% minimum, 100% optical Sortex clean',
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is 1121 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: '1121 Basmati Rice (Kainat) is an extra-long grain aromatic Basmati grown in the fertile Himalayan-fed river basins of Punjab and upper Sindh. Each slender grain expands up to 2.5 times its raw length when cooked, without splitting or sticking.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the grain length of 1121 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The raw grain averages 8.35 to 8.4 mm. After cooking it elongates to 20 to 22 mm.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What are the 1121 basmati rice specifications?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Average grain length 8.35 to 8.4 mm, moisture maximum 12.5%, broken ratio maximum 1.0% to 2.0%, purity 96% minimum, 100% optical Sortex clean, chalky grains under 2.0%, damaged or discoloured grains under 0.5% and no foreign matter.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is 1121 basmati rice available as sella and steamed rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. It is supplied as White (Raw), Parboiled (Golden and White or Creamy Sella) and Steamed rice.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How is 1121 basmati rice packed for export?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "In 1 kg, 2 kg, 5 kg and 10 kg retail pouches or non-woven zipper bags, in 20 kg, 25 kg, 40 kg and 50 kg PP or cotton sacks, or in custom private label packaging with the buyer's branding.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the price of 1121 basmati rice in Pakistan?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The export price depends on the processing form, packaging, quantity and trade terms (FOB or CIF). Send your requirement through the quote form or WhatsApp and our trade desk will reply with a quote.',
                    },
                  },
                ],
              },
            ],
          },
        };
      }

      if (p.slug === 'super-kernel-basmati-rice') {
        const canonical = 'https://www.modularagro.com/products/super-kernel-basmati-rice';
        const title = 'Super Kernel Basmati Rice Price & Specs | Pakistan Export';
        const description =
          'Super Kernel Basmati rice from Pakistan: 7.2 – 7.4 mm slender, naturally aged grain. See specification, packaging and request an FOB or CIF export quote.';
        return {
          path: `/products/${p.slug}`,
          title,
          description,
          canonical,
          ogType: 'website',
          ogImage: 'https://www.modularagro.com/images/products/super-kernel.jpg',
          schema: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.modularagro.com/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Products',
                    item: 'https://www.modularagro.com/products',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Super Kernel Basmati Rice',
                    item: canonical,
                  },
                ],
              },
              {
                '@type': 'Product',
                '@id': `${canonical}#product`,
                name: 'Super Kernel Basmati Rice',
                url: canonical,
                image: 'https://www.modularagro.com/images/products/super-kernel.jpg',
                category: 'Basmati Rice',
                description:
                  'Super Kernel Basmati Rice from Pakistan: slender, needle-shaped grain averaging 7.2 to 7.4 mm, naturally aged. Supplied as White (Raw), Parboiled (Sella) and Steamed rice, FOB or CIF.',
                countryOfOrigin: {
                  '@type': 'Country',
                  name: 'Pakistan',
                },
                additionalProperty: [
                  { '@type': 'PropertyValue', name: 'Average raw grain length', value: '7.2 - 7.4 mm' },
                  { '@type': 'PropertyValue', name: 'Moisture content', value: 'Max 12.0%' },
                  { '@type': 'PropertyValue', name: 'Broken ratio', value: 'Max 1.5% - 2.0%' },
                  {
                    '@type': 'PropertyValue',
                    name: 'Purity',
                    value: '95% minimum, 100% optical Sortex clean',
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is Super Kernel basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Super Kernel Basmati Rice is a premium aromatic Basmati from Pakistan, grown in the Kalar basmati belt of Punjab and naturally cured and aged to lock in its sweet floral aroma and slender elongation when cooked.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the grain length of Super Kernel basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The uncooked kernel is slender and needle-shaped, averaging 7.2 to 7.4 mm.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What are the Super Kernel basmati rice specifications?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Average grain length 7.2 to 7.4 mm, moisture maximum 12.0%, broken ratio maximum 1.5% to 2.0%, purity 95% minimum, 100% optical Sortex clean, silky Sortex clean milling grade, naturally aged 12 to 24 months or fresh crop. Chalky grains are under 2.0%, damaged grains under 0.5% and foreign matter is nil.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is Super Kernel the same as 1121 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'No. They are separate Basmati grades. Super Kernel averages 7.2 to 7.4 mm raw and is known for its sweet floral aroma. 1121 averages 8.35 to 8.4 mm raw and is chosen for its cooking elongation.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is Super Kernel basmati rice available as sella and steamed rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How is Super Kernel basmati rice packed for export?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'In 1 kg, 2 kg, 5 kg and 10 kg retail packs, in 20 kg, 25 kg, 40 kg and 50 kg PP or cotton bags, or with private label branding, barcoding and multi-lingual prints.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the price of Super Kernel basmati rice from Pakistan?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The export price depends on the processing form, packaging, quantity and trade terms (FOB or CIF). Send your requirement through the quote form or WhatsApp and our trade desk will reply with a quote.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the minimum order for Super Kernel basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
                    },
                  },
                ],
              },
            ],
          },
        };
      }

      if (p.slug === 'super-basmati-rice') {
        const canonical = 'https://www.modularagro.com/products/super-basmati-rice';
        const title = 'Super Basmati Rice Price & Specs | Pakistan Export';
        const description =
          'Super Basmati Rice from Pakistan: 7.0 – 7.2 mm aromatic grain with a nutty fragrance. See specification, packaging and request an FOB or CIF export quote.';
        return {
          path: `/products/${p.slug}`,
          title,
          description,
          canonical,
          ogType: 'website',
          ogImage: 'https://www.modularagro.com/images/products/super-kernel.jpg',
          schema: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.modularagro.com/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Products',
                    item: 'https://www.modularagro.com/products',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Super Basmati Rice',
                    item: canonical,
                  },
                ],
              },
              {
                '@type': 'Product',
                '@id': `${canonical}#product`,
                name: 'Super Basmati Rice',
                url: canonical,
                image: 'https://www.modularagro.com/images/products/super-kernel.jpg',
                category: 'Basmati Rice',
                description:
                  'Super Basmati Rice from Pakistan: traditional heritage aromatic Basmati averaging 7.0 to 7.2 mm, with a natural nutty fragrance. Supplied as White (Raw), Parboiled (Sella) and Steamed rice, FOB or CIF.',
                countryOfOrigin: {
                  '@type': 'Country',
                  name: 'Pakistan',
                },
                additionalProperty: [
                  { '@type': 'PropertyValue', name: 'Average raw grain length', value: '7.0 - 7.2 mm' },
                  { '@type': 'PropertyValue', name: 'Moisture content', value: 'Max 12.5%' },
                  { '@type': 'PropertyValue', name: 'Broken ratio', value: 'Max 2.0%' },
                  { '@type': 'PropertyValue', name: 'Purity', value: '95% minimum' },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is Super Basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Super Basmati Rice is a traditional heritage aromatic Basmati cultivar from the Punjab Basmati Bowl of Pakistan, known for its natural nutty fragrance, delicate grain tenderness and dependable elongation.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the grain length of Super Basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The raw grain averages 7.0 to 7.2 mm.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What are the Super Basmati rice specifications?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Average grain length 7.0 to 7.2 mm, moisture maximum 12.5%, broken ratio maximum 2.0%, purity 95% minimum, silky Sortex clean milling grade. Chalky grains are under 2.5% and damaged grains under 0.5%.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is Super Basmati the same as Super Kernel basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'No. They are separate Basmati grades. Super Basmati averages 7.0 to 7.2 mm raw and has a natural nutty fragrance with delicate tenderness. Super Kernel averages 7.2 to 7.4 mm raw and is known for its sweet floral aroma.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is Super Basmati rice available as sella and steamed rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How is Super Basmati rice packed for export?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: "In 5 kg, 10 kg, 20 kg, 25 kg and 50 kg export bags, or in custom packaging made to the buyer's specifications.",
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the price of Super Basmati rice from Pakistan?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The export price depends on the processing form, packaging, quantity and trade terms (FOB or CIF). Send your requirement through the quote form or WhatsApp and our trade desk will reply with a quote.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the minimum order for Super Basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
                    },
                  },
                ],
              },
            ],
          },
        };
      }

      if (p.slug === 'pk-385-basmati-rice') {
        const canonical = 'https://www.modularagro.com/products/pk-385-basmati-rice';
        const title = 'PK-385 Basmati Rice Price & Specs | Pakistan Export';
        const description =
          'PK-385 Basmati rice from Pakistan: 6.8 – 7.0 mm classic Punjab grain that resists breaking. See specification, packaging and request an FOB or CIF quote.';
        return {
          path: `/products/${p.slug}`,
          title,
          description,
          canonical,
          ogType: 'website',
          ogImage: 'https://www.modularagro.com/images/products/super-kernel.jpg',
          schema: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.modularagro.com/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Products',
                    item: 'https://www.modularagro.com/products',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'PK-385 Basmati Rice',
                    item: canonical,
                  },
                ],
              },
              {
                '@type': 'Product',
                '@id': `${canonical}#product`,
                name: 'PK-385 Basmati Rice',
                url: canonical,
                image: 'https://www.modularagro.com/images/products/super-kernel.jpg',
                category: 'Basmati Rice',
                description:
                  'PK-385 Basmati Rice from Pakistan: classic Punjab Basmati averaging 6.8 to 7.0 mm, with a hearty kernel that resists breaking during prolonged cooking. Supplied as White (Raw), Parboiled (Sella) and Steamed rice, FOB or CIF.',
                countryOfOrigin: {
                  '@type': 'Country',
                  name: 'Pakistan',
                },
                additionalProperty: [
                  { '@type': 'PropertyValue', name: 'Average raw grain length', value: '6.8 - 7.0 mm' },
                  { '@type': 'PropertyValue', name: 'Moisture content', value: 'Max 12.5%' },
                  { '@type': 'PropertyValue', name: 'Broken ratio', value: 'Max 2.0%' },
                  { '@type': 'PropertyValue', name: 'Purity', value: '95% minimum' },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is PK-385 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'PK-385 Basmati Rice, also written PK 385 and known as Basmati 385, is a classic Punjab Basmati from Pakistan. It is one of the foundational commercial Basmati strains of Pakistan, with a pronounced aromatic profile and a hearty kernel that resists breaking during prolonged cooking.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the grain length of PK-385 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The raw grain averages 6.8 to 7.0 mm.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What are the PK-385 basmati rice specifications?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Average grain length 6.8 to 7.0 mm, moisture maximum 12.5%, broken ratio maximum 2.0%, purity 95% minimum, silky Sortex clean milling grade. Chalky grains are under 2.5% and damaged grains under 0.5%.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Which basmati rice is best for heavy cooking?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'PK-385 is chosen for heavy cooking because its hearty grain body maintains its structure under heavy steam cooking. Sella (parboiled) adds ultra-hard kernels that resist breakage. For a longer grain, see Super Kernel (7.2 to 7.4 mm) or 1121 (8.35 to 8.4 mm).',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the difference between basmati rice and normal rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'On our list of Pakistani export varieties, Basmati varieties average 6.8 to 8.4 mm raw and are the aromatic range, while the non-Basmati long grain varieties average 6.0 to 6.8 mm. PK-385 is the shortest of our Basmati grades at 6.8 to 7.0 mm.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Is PK-385 available as sella and steamed rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. It is supplied as White (Raw), Parboiled (Sella, in Golden and White or Creamy colours) and Steamed rice.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How is PK-385 basmati rice packed for export?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'In 10 kg, 20 kg, 25 kg and 50 kg PP or jute sacks, or with private label branding and bulk packaging.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the price of PK-385 basmati rice from Pakistan?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The export price depends on the processing form, packaging, quantity and trade terms (FOB or CIF). Send your requirement through the quote form or WhatsApp and our trade desk will reply with a quote.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the minimum order for PK-385 basmati rice?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'One 20-foot container is the usual minimum, on FOB or CIF terms.',
                    },
                  },
                ],
              },
            ],
          },
        };
      }

      return {
        path: `/products/${p.slug}`,
        title: `${p.name} | Rice Sourcing from Pakistan | Modular Traders`,
        description: p.shortDescription || `${p.name} sourcing coordination via Modular Traders and Brokerage in Karachi, Pakistan.`,
        canonical: `https://www.modularagro.com/products/${p.slug}`,
      };
    });

  return [...staticRoutes, ...blogRoutes, ...productRoutes];
}
