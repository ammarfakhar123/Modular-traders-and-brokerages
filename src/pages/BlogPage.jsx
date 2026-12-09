import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Users } from 'lucide-react';
import { blogPosts } from '@/data/blogs';

export default function BlogPage({ onOpenQuote }) {
  return (
    <main className="w-full pt-[96px] sm:pt-[112px] pb-16 sm:pb-24 bg-[#FCFBF8] text-slate-800">
      {/* Page Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="rounded-3xl bg-[#FAF8F3] border border-[#D5E5DC] p-6 sm:p-10 lg:p-12 shadow-xs text-center">
          <div className="max-w-2xl mx-auto space-y-3 sm:space-y-4">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#072B1F]">
                Modular Traders and Brokerage &bull; Trade Insights
              </span>
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
            </div>

            <h1 className="font-sans text-3xl xs:text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.16]">
              Blogs
            </h1>

            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Articles, industry notes, and buyer stories from our Karachi brokerage desk &mdash; exploring Pakistani Basmati and non-Basmati rice sourcing, quality practices, and international trade updates.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-[#D5E5DC] hover:border-[#155437] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <Link to={post.url} className="block relative h-52 sm:h-56 overflow-hidden bg-[#FAF8F3]">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-xs">
                      {post.series}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744] shadow-xs">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#155437]" />
                      {post.primaryKeyword}
                    </span>
                  </div>

                  <h2 className="font-sans text-lg sm:text-xl font-bold text-[#072B1F] leading-snug group-hover:text-[#155437] transition-colors">
                    <Link to={post.url}>{post.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
                    <Users className="w-3.5 h-3.5 text-[#155437] mt-0.5 shrink-0" />
                    <span>{post.audience}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link
                  to={post.url}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4 text-[#B8860B] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <button
                  type="button"
                  onClick={() => onOpenQuote && onOpenQuote()}
                  className="bg-[#072B1F] hover:bg-[#155437] text-white px-3.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Enquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
