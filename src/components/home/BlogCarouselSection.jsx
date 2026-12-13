import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { blogPosts } from '@/data/blogs';

export default function BlogCarouselSection() {
  const scrollRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const idx = Math.round(scrollLeft / Math.max(clientWidth * 0.85, 1));
    setActiveIdx(Math.min(Math.max(idx, 0), blogPosts.length - 1));
  };

  const scrollToIndex = (idx) => {
    setActiveIdx(idx);
    if (!scrollRef.current) return;
    const w = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollTo({ left: idx * w, behavior: 'smooth' });
  };

  return (
    <section id="blog-section" className="py-12 sm:py-20 lg:py-24 bg-white border-b border-[#D5E5DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5 sm:mb-3">
              <span className="w-5 sm:w-6 h-[2px] bg-[#B8860B]" />
              <span className="text-[10px] xs:text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#072B1F]">
                Trade Insights &bull; Buyer Guides
              </span>
            </div>

            <h2 className="font-sans text-2xl xs:text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#072B1F] leading-[1.18] mb-2">
              Latest from Our Rice Brokerage Blog
            </h2>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-normal">
              Practical resources on working with rice brokers in Pakistan, defining written specifications, and coordinating FOB, CFR, and CIF shipments.
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#072B1F] hover:text-[#155437] transition shrink-0"
            >
              <span>View All Blogs</span>
              <ArrowRight className="w-4 h-4 text-[#B8860B]" />
            </Link>

            {blogPosts.length > 1 && (
              <div className={`flex items-center gap-1.5 ${blogPosts.length <= 3 ? 'lg:hidden' : ''}`}>
                <button
                  type="button"
                  onClick={() => scrollToIndex(Math.max(activeIdx - 1, 0))}
                  disabled={activeIdx === 0}
                  className="w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-40 transition cursor-pointer"
                  aria-label="Previous blog article"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToIndex(Math.min(activeIdx + 1, blogPosts.length - 1))}
                  disabled={activeIdx === blogPosts.length - 1}
                  className="w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#D5E5DC] flex items-center justify-center text-[#072B1F] disabled:opacity-40 transition cursor-pointer"
                  aria-label="Next blog article"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Responsive Blog Carousel (Works on Phone & Desktop) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none scroll-smooth"
        >
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className={`snap-center shrink-0 bg-[#FAF8F3] rounded-2xl border border-[#D5E5DC] hover:border-[#155437] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 group ${
                blogPosts.length === 1
                  ? 'w-full grid grid-cols-1 lg:grid-cols-12'
                  : 'w-[82vw] sm:w-[320px] lg:w-[calc(33.333%-13.5px)] flex flex-col justify-between'
              }`}
            >
              <Link
                to={post.url}
                className={`block relative overflow-hidden bg-slate-100 ${
                  blogPosts.length === 1 ? 'lg:col-span-5 h-56 sm:h-64 lg:h-full min-h-[240px]' : 'h-40 sm:h-44'
                }`}
              >
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-white/95 text-[#072B1F] border border-[#D5E5DC] shadow-xs">
                    {post.series}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-[#072B1F] text-[#CFA744] shadow-xs">
                    {post.category}
                  </span>
                </div>
              </Link>

              <div
                className={`p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 ${
                  blogPosts.length === 1 ? 'lg:col-span-7 lg:p-8' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#B8860B]" />
                      {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 line-clamp-1">
                      <BookOpen className="w-3 h-3 text-[#155437] shrink-0" />
                      <span className="truncate">{post.primaryKeyword}</span>
                    </span>
                  </div>

                  <h3 className="font-sans text-base sm:text-lg font-extrabold text-[#072B1F] leading-snug line-clamp-2 group-hover:text-[#155437] transition-colors">
                    <Link to={post.url}>{post.title}</Link>
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#D5E5DC] flex items-center justify-between gap-2">
                  <Link
                    to={post.url}
                    className="inline-flex items-center gap-1.5 bg-[#072B1F] hover:bg-[#155437] text-white px-3.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition shadow-xs shrink-0"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#CFA744]" />
                  </Link>

                  <span className="text-[10px] text-slate-500 font-medium truncate">
                    {post.audience}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Dots when multiple posts exist */}
        {blogPosts.length > 1 && (
          <div className={`flex items-center justify-center gap-1.5 pt-4 ${blogPosts.length <= 3 ? 'lg:hidden' : ''}`}>
            {blogPosts.map((post, idx) => (
              <button
                key={post.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`transition-all duration-200 rounded-full cursor-pointer ${
                  activeIdx === idx ? 'w-6 h-2 bg-[#072B1F]' : 'w-2 h-2 bg-slate-300'
                }`}
                aria-label={`Go to blog ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
