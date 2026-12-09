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
      title: 'Pakistani Rice Varieties | Basmati & Non-Basmati | Modular Traders',
      description:
        'Browse 12 Pakistani Basmati and non-Basmati rice varieties coordinated by Modular Traders and Brokerage, including 1121, Super Kernel, IRRI-6, IRRI-9, and PK-348.',
      canonical: 'https://www.modularagro.com/products',
    },
    {
      path: '/processing',
      title: 'Rice Processing, Packaging & Shipment Coordination | Modular Traders',
      description:
        'Explore White (Raw), Parboiled (Sella), and Steamed rice processing options, export packaging, and FOB Karachi, CFR, and CIF shipment coordination.',
      canonical: 'https://www.modularagro.com/processing',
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

    if (post.slug === 'how-to-import-rice-from-pakistan') {
      base.schema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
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
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              ...post.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
              {
                '@type': 'Question',
                name: 'How do I get a price quote for Pakistani rice?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Send the rice variety, processing form, packaging, quantity and destination port through our quote form or email info@modularagro.com. We respond within one business hour.',
                },
              },
            ],
          },
        ],
      };
    }

    return base;
  });

  const productRoutes = initialProducts
    .filter((p) => !p.isService && p.active !== false && p.slug)
    .map((p) => ({
      path: `/products/${p.slug}`,
      title: `${p.name} | Rice Sourcing from Pakistan | Modular Traders`,
      description: p.shortDescription || `${p.name} sourcing coordination via Modular Traders and Brokerage in Karachi, Pakistan.`,
      canonical: `https://www.modularagro.com/products/${p.slug}`,
    }));

  return [...staticRoutes, ...blogRoutes, ...productRoutes];
}
