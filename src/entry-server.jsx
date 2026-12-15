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
      post.slug === 'top-rice-exporting-countries'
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
    .map((p) => ({
      path: `/products/${p.slug}`,
      title: `${p.name} | Rice Sourcing from Pakistan | Modular Traders`,
      description: p.shortDescription || `${p.name} sourcing coordination via Modular Traders and Brokerage in Karachi, Pakistan.`,
      canonical: `https://www.modularagro.com/products/${p.slug}`,
    }));

  return [...staticRoutes, ...blogRoutes, ...productRoutes];
}
