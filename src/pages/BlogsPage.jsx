import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  BookOpen,
  Clock,
  Calendar,
  X,
  ArrowRight,
  ArrowLeft,
  Search,
  Sparkles,
  Coins,
  Briefcase,
  Car,
  RotateCcw,
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const LOAN_GUIDE_LINKS = [
  {
    id: 'imarisha',
    title: 'Imarisha Loan',
    range: 'Ksh 5,000 – 100,000',
    desc: 'Unlimited daily M-Pesa repayments tailored for active daily traders.',
    icon: Coins,
  },
  {
    id: 'dumisha',
    title: 'Dumisha Loan',
    range: 'Ksh 20,000 – 100,000',
    desc: 'Predictable weekly instalments built for steady shop cash flow.',
    icon: Briefcase,
  },
  {
    id: 'stawika',
    title: 'Stawika Loan',
    range: 'Ksh 100,000 – 1,000,000',
    desc: 'Logbook-backed enterprise financing for expansion & equipment.',
    icon: Car,
  },
];

function formatArticleParagraph(para) {
  const match = para.match(/^(\d+\.\s+[^:]+:)(.*)$/);
  if (!match) return para;
  return (
    <>
      <strong className="font-bold text-primary-500">{match[1]}</strong>
      {match[2]}
    </>
  );
}

export default function BlogsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState(null);

  const articlesRef = useRef(null);

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setSelectedCategory(cat);
  }, [searchParams]);

  // Close reader on Escape and lock body scroll while open
  useEffect(() => {
    if (!activePost) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePost]);

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: BLOG_POSTS.length };
    for (const post of BLOG_POSTS) {
      counts[post.category] = (counts[post.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const isEditorialAllView = selectedCategory === 'all' && searchQuery.trim() === '';
  const featuredPost = isEditorialAllView ? filteredPosts[0] : null;
  const gridPosts = isEditorialAllView ? filteredPosts.slice(1, 7) : filteredPosts;
  const spotlightBottomPost = isEditorialAllView ? filteredPosts[7] || null : null;

  const activePostIndex = activePost
    ? filteredPosts.findIndex((p) => p.id === activePost.id)
    : -1;
  const prevPost = activePostIndex > 0 ? filteredPosts[activePostIndex - 1] : null;
  const nextPost =
    activePostIndex >= 0 && activePostIndex < filteredPosts.length - 1
      ? filteredPosts[activePostIndex + 1]
      : null;

  const scrollToArticles = () => {
    articlesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="Insights That Power Enterprise"
        highlight="Growth"
        description="Practical cash-flow guides, branch updates across 55+ towns, and real Kenyan entrepreneur stories."
        breadcrumb={[{ label: 'Blog & Insights' }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={scrollToArticles}
            className="btn-gold !px-6 !py-3 text-sm"
          >
            <span>Browse Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link to="/products/imarisha" className="btn-outline-white !px-6 !py-3 text-sm">
            <span>Explore Business Loans</span>
          </Link>
        </div>
      </PageHero>

      {/* 2. Search, Category Tabs, Featured Lead & Articles Grid */}
      <section ref={articlesRef} className="py-14 md:py-20 scroll-mt-24">
        <div className="container-custom space-y-10">
          {/* Unified Filter & Search Bar */}
          <div className="card p-4 sm:p-5 bg-white border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {BLOG_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500 text-secondary-400 shadow-soft'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides or stories..."
                className="field !py-2.5 !pl-10 text-xs sm:text-sm"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="card p-12 text-center bg-white border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-primary-500">
                  No articles matched &ldquo;{searchQuery}&rdquo;
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Try a different keyword or browse all {BLOG_POSTS.length} articles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleSelectCategory('all');
                }}
                className="btn-primary !py-2.5 !px-5 text-xs font-bold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Show All Articles</span>
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Featured Lead Article Card (Editorial All-Posts View) */}
              {featuredPost && (
                <article className="card card-hover overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200/80 shadow-lift group">
                  <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] overflow-hidden bg-slate-100">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-primary-900/10" />
                    <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-400 text-primary-900 text-xs font-extrabold shadow-sm">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Featured Guide</span>
                      </span>
                      <span className="px-3 py-1 rounded-full bg-primary-900/85 text-white text-xs font-bold backdrop-blur-sm">
                        {featuredPost.categoryName}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-secondary-600" />
                          <span>{featuredPost.date}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-secondary-600" />
                          <span>{featuredPost.readTime}</span>
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 leading-tight group-hover:text-primary-700 transition-colors">
                        {featuredPost.title}
                      </h2>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {featuredPost.excerpt}
                      </p>

                      {featuredPost.content[1] && (
                        <p className="text-xs text-slate-500 leading-relaxed border-l-2 border-secondary-400 pl-3.5">
                          {featuredPost.content[1]}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActivePost(featuredPost)}
                        className="btn-primary !py-2.5 !px-5 text-xs font-bold"
                      >
                        <BookOpen className="w-4 h-4 text-secondary-400" />
                        <span>Read Featured Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Symmetrical Articles Grid */}
              {gridPosts.length > 0 && (
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    isEditorialAllView
                      ? 'md:grid-cols-2 lg:grid-cols-3'
                      : 'md:grid-cols-2 max-w-5xl mx-auto'
                  }`}
                >
                  {gridPosts.map((post) => (
                    <ArticleCard
                      key={post.id}
                      post={post}
                      onRead={() => setActivePost(post)}
                    />
                  ))}
                </div>
              )}

              {/* Closing Horizontal Spotlight Card (keeps All-Posts grid balanced at 1 + 6 + 1 = 8) */}
              {spotlightBottomPost && (
                <article className="card card-hover overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white border border-slate-200/80 group">
                  <div className="lg:col-span-5 relative min-h-[240px] overflow-hidden bg-slate-100">
                    <img
                      src={spotlightBottomPost.image}
                      alt={spotlightBottomPost.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-900/85 text-secondary-300 text-xs font-bold backdrop-blur-sm">
                      {spotlightBottomPost.categoryName}
                    </span>
                  </div>
                  <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-secondary-600" />
                          <span>{spotlightBottomPost.date}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-secondary-600" />
                          <span>{spotlightBottomPost.readTime}</span>
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-primary-500 group-hover:text-primary-700 transition-colors">
                        {spotlightBottomPost.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {spotlightBottomPost.excerpt}
                      </p>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setActivePost(spotlightBottomPost)}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary-600 hover:text-secondary-600 transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Read Full Article</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. From Insights to Action: Loan Facilities Strip */}
      <section className="py-16 md:py-20 bg-white border-y border-slate-200/80">
        <div className="container-custom space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Financing Solutions
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                Put These Insights Into Action
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-xl">
                Choose a facility aligned with your business cash-flow cycle and apply online or at
                any of our 55+ branches.
              </p>
            </div>
            <Link to="/branches" className="btn-ghost !py-2.5 !px-5 text-xs font-bold self-start md:self-auto">
              <span>Find Nearest Branch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOAN_GUIDE_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="card card-hover p-6 flex flex-col justify-between bg-slate-50/70 border border-slate-200/80 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-primary-500 text-secondary-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-primary-600">
                        {item.range}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-primary-500 group-hover:text-secondary-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-200/70 inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 group-hover:text-secondary-600">
                    <span>Explore {item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Bottom High-Conversion CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Need Tailored Advice for Your{' '}
            <span className="text-gradient-gold">Business?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak directly with a Newark Frontiers relationship officer or start your loan
            application online in minutes.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products/imarisha" className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto">
              <span>Apply for a Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contacts"
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Full Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-reader-title"
          className="fixed inset-0 z-50 bg-primary-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-lift border border-slate-100 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-slate-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                aria-label="Close reader"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6">
                <span className="px-3.5 py-1 rounded-full bg-secondary-400 text-primary-900 text-xs font-extrabold shadow">
                  {activePost.categoryName}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-secondary-600" />
                  <span>{activePost.date}</span>
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-secondary-600" />
                  <span>{activePost.readTime}</span>
                </span>
              </div>

              <h2
                id="blog-reader-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 leading-tight"
              >
                {activePost.title}
              </h2>

              <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed border-t border-slate-100 pt-5">
                {activePost.content.map((para, i) => (
                  <p key={i}>{formatArticleParagraph(para)}</p>
                ))}
              </div>

              {/* Reader Navigation & CTA */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  {prevPost ? (
                    <button
                      type="button"
                      onClick={() => setActivePost(prevPost)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary-600 transition-colors text-left"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                      <span className="line-clamp-1 max-w-[200px]">
                        Prev: {prevPost.title}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextPost ? (
                    <button
                      type="button"
                      onClick={() => setActivePost(nextPost)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-primary-600 transition-colors text-right"
                    >
                      <span className="line-clamp-1 max-w-[200px]">
                        Next: {nextPost.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  ) : (
                    <span />
                  )}
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2">
                  <Link
                    to="/products/imarisha"
                    onClick={() => setActivePost(null)}
                    className="btn-primary text-xs !px-5 !py-2.5 w-full sm:w-auto"
                  >
                    <span>Explore Our Business Loans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    className="btn-ghost text-xs !px-5 !py-2.5 w-full sm:w-auto"
                  >
                    Close Article
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ArticleCard({ post, onRead }) {
  return (
    <article className="group card card-hover overflow-hidden flex flex-col justify-between bg-white h-full">
      <div>
        <div className="relative h-56 overflow-hidden bg-slate-100">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-900/85 text-secondary-300 text-xs font-bold backdrop-blur-sm">
            {post.categoryName}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold mb-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-secondary-600" />
              <span>{post.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-secondary-600" />
              <span>{post.readTime}</span>
            </span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-primary-500 mb-2.5 group-hover:text-secondary-600 transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-slate-100">
        <button
          type="button"
          onClick={onRead}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary-600 hover:text-secondary-600 transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Read Full Article</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
