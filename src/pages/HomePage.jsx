import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Coins,
  Briefcase,
  Car,
  MapPin,
  Volume2,
  VolumeX,
  Quote,
  ShieldCheck,
} from 'lucide-react';
import {
  cldImg,
  COMPANY_INFO,
  HERO_SLIDES,
  WHY_NEWARK_FEATURES,
  LOAN_PRODUCTS,
  SUCCESS_STORIES,
  BLOG_POSTS,
} from '../data/siteData';

export default function HomePage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeProductId, setActiveProductId] = useState('imarisha');
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoSectionRef = useRef(null);
  const videoRef = useRef(null);

  // Auto-advance hero carousel every 6.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Preload remaining hero slides
  useEffect(() => {
    const timer = setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((s) => {
        const img = new Image();
        img.src = s.image;
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Lazy-load showcase video when close to viewport
  useEffect(() => {
    const el = videoSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const slide = HERO_SLIDES[currentSlide];
  const activeProduct = LOAN_PRODUCTS[activeProductId];

  const handleHeroCta = () => {
    if (slide.ctaLink.startsWith('#')) {
      const el = document.getElementById(slide.ctaLink.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(slide.ctaLink);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-mesh-navy text-white flex flex-col justify-between">
        {/* Carousel Background Images */}
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt={s.title}
              fetchpriority={idx === 0 ? 'high' : 'auto'}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`h-full w-full object-cover object-center brightness-45 scale-105 ${
                idx === currentSlide ? 'animate-ken-burns' : ''
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/70 to-primary-900/40" />
            <div className="absolute inset-0 bg-grid opacity-35" />
          </div>
        ))}

        {/* Ambient Glows */}
        <div
          className="absolute top-1/4 right-5 sm:right-20 h-96 w-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(210,180,30,0.16), transparent 72%)' }}
        />
        <div
          className="absolute bottom-20 left-10 h-80 w-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(77,92,125,0.26), transparent 72%)' }}
        />

        {/* Hero Content */}
        <div className="container-custom relative z-10 flex-1 flex flex-col justify-center pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Dynamic Headline */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 drop-shadow-md">
              {slide.title.split(',')[0]}
              {slide.title.includes(',') && (
                <>
                  ,<br className="hidden sm:inline" />
                  <span className="text-gradient-gold"> {slide.title.split(',')[1]}</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-xl text-slate-200/90 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
              {slide.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleHeroCta}
                className="btn-gold group !px-8 !py-4 text-base w-full sm:w-auto"
              >
                <span>{slide.cta}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <Link
                to="/branches"
                className="btn-outline-white !px-7 !py-4 text-base w-full sm:w-auto flex items-center justify-center gap-2.5"
              >
                <MapPin className="h-5 w-5 text-secondary-400" />
                <span>Find a Branch</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Progress Tickers */}
        <div className="container-custom relative z-10 pb-8">
          <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className="group text-left space-y-1.5 focus:outline-none"
              >
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-secondary-400 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? 'w-full' : 'w-0 group-hover:w-1/3'
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] font-semibold tracking-wider uppercase transition-colors hidden sm:block ${
                    idx === currentSlide ? 'text-secondary-300' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  0{idx + 1} · {s.title.slice(0, 18)}...
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Smooth Bottom Gradient Fade */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f6f7fb] to-transparent pointer-events-none" />
      </section>

      {/* 2. STATS KPI RIBBON */}
      <section className="relative z-20 -mt-8 sm:-mt-12 container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6 rounded-3xl bg-white shadow-lift border border-slate-200/80">
          <div className="p-4 text-center border-r border-slate-100 last:border-r-0">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500 mb-1">
              55+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-500">Branches Nationwide</div>
          </div>
          <div className="p-4 text-center border-r border-slate-100 last:border-r-0">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-secondary-600 mb-1">
              15,000+
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-500">Entrepreneurs Funded</div>
          </div>
          <div className="p-4 text-center border-r border-slate-100 last:border-r-0">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500 mb-1">
              24–48h
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-500">Fast Turnaround</div>
          </div>
          <div className="p-4 text-center">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-secondary-600 mb-1">
              98%
            </div>
            <div className="text-xs sm:text-sm font-semibold text-slate-500">Client Success Rate</div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LOAN PRODUCTS SHOWCASE (#our-products) */}
      <section id="our-products" className="py-20 md:py-28 relative scroll-mt-24">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-500 tracking-tight">
                Financing That Fits Your <span className="text-secondary-600">Daily Cash Flow</span>
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl text-base sm:text-lg">
                Choose the facility tailored to your business rhythm — from flexible daily M-Pesa repayments to enterprise logbook financing up to Ksh 1,000,000.
              </p>
            </div>
            <Link
              to="/products/imarisha"
              className="btn-ghost self-start md:self-auto gap-2"
            >
              <span>Explore Loan Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Product Switcher Segmented Control */}
          <div className="grid grid-cols-3 gap-3 max-w-3xl mb-8 bg-slate-200/70 p-1.5 rounded-2xl">
            {[
              { id: 'imarisha', name: 'Imarisha Loan', sub: 'Daily Pay • 5K–100K', icon: Coins },
              { id: 'dumisha', name: 'Dumisha Loan', sub: 'Weekly Pay • 20K–100K', icon: Briefcase },
              { id: 'stawika', name: 'Stawika Loan', sub: 'Logbook • 100K–1M', icon: Car },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeProductId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveProductId(tab.id)}
                  className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-white text-primary-500 shadow-soft -translate-y-0.5'
                      : 'text-slate-600 hover:text-primary-500'
                  }`}
                >
                  <Icon className={`h-6 w-6 mb-1.5 ${isActive ? 'text-secondary-600' : 'text-slate-400'}`} />
                  <span className="text-xs sm:text-base font-extrabold text-center">
                    {tab.name}
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium opacity-70 hidden sm:block mt-0.5">
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Product Bento Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-lift border border-slate-200 bg-white">
            {/* Left Dark Showcase Column */}
            <div className="lg:col-span-5 bg-mesh-navy text-white p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                style={{ backgroundImage: `url("${activeProduct.image}")` }}
              />
              <div className="absolute inset-0 bg-grid opacity-30" />

              <div className="relative z-10">
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  {activeProduct.name}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base mt-2 line-clamp-2">
                  {activeProduct.tagline}
                </p>
              </div>

              <div className="relative z-10 my-8 p-6 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-md">
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">
                  Financing Limit
                </div>
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-secondary-400 tracking-tight">
                  {activeProduct.range}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 mt-2 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Repayment: {activeProduct.repaymentFrequency}</span>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Instant disbursement to M-Pesa or Bank account</span>
              </div>
            </div>

            {/* Right Product Details & Actions */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-8 bg-white">
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Product Highlights & Overview
                  </h4>
                </div>

                <p className="text-slate-600 leading-relaxed text-base">
                  {activeProduct.shortDescription}
                </p>

                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                    Key Features & Advantages
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeProduct.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <CheckCircle2 className="h-4 w-4 text-secondary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-slate-700">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3.5">
                <Link
                  to={`/products/${activeProduct.id}`}
                  className="w-full sm:w-auto btn-primary !px-8 !py-3.5 text-sm"
                >
                  <span>Apply for {activeProduct.name}</span>
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
                <Link
                  to="/branches"
                  className="w-full sm:w-auto btn-ghost !px-6 !py-3.5 text-sm flex items-center justify-center gap-2"
                >
                  <MapPin className="h-4 w-4 text-primary-600" />
                  <span>Find Nearest Branch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHO WE ARE & BENTO STORY */}
      <section className="py-20 bg-slate-100/70 relative overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            {/* Left Story Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-500 tracking-tight leading-[1.1]">
                Investing in Every Entrepreneur’s Dream Since 2017
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                Newark is a registered financial services company in Kenya, operating as a Credit-Only Institution dedicated to unlocking the potential of micro, small, and medium enterprises.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                We believe in promoting sustainable business growth through accessible credit and practical financial literacy. Whether you operate a retail shop, fresh produce stall, or growing logistics enterprise, Newark walks with you every step of the journey.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link to="/about/who-we-are" className="btn-primary">
                  <span>Discover Who We Are</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/branches" className="btn-ghost">
                  <span>Explore 55+ Branches</span>
                </Link>
              </div>
            </div>

            {/* Right Photo Duo Collage */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-6">
              <div className="relative w-64 sm:w-72 h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lift border-4 border-white transform -rotate-3 transition-transform hover:rotate-0 duration-500">
                <img
                  src={cldImg(
                    'https://res.cloudinary.com/mv6tu50b/image/upload/v1781340988/d0d64242-0ff4-4951-a385-2a32c1c754e1.png',
                    560
                  )}
                  alt="Newark Frontiers Team"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative w-64 sm:w-72 h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lift border-4 border-white -ml-20 mt-16 transform rotate-3 transition-transform hover:rotate-0 duration-500 z-10">
                <img
                  src={cldImg(
                    'https://res.cloudinary.com/mv6tu50b/image/upload/v1781500890/32beac1e-353a-4de7-9579-681fe22ca0d2.png',
                    560
                  )}
                  alt="Newark Frontiers Entrepreneur"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Why Newark Frontiers Bento Cards */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
              Why Kenyan Entrepreneurs Choose Us
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_NEWARK_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="group card card-hover overflow-hidden flex flex-col"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={feat.image}
                    alt={feat.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-secondary-400 text-primary-900 text-xs font-extrabold shadow">
                      {feat.highlight}
                    </span>
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-xl font-extrabold text-primary-500 mb-2 group-hover:text-secondary-600 transition-colors">
                      {feat.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
                    {feat.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VIDEO SHOWCASE SECTION */}
      <section ref={videoSectionRef} className="py-20 md:py-28 bg-primary-900 text-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-black">
            {shouldLoadVideo ? (
              <video
                ref={videoRef}
                className="w-full h-[450px] sm:h-[540px] object-cover brightness-50"
                playsInline
                autoPlay
                loop
                muted={isVideoMuted}
                preload="none"
                poster={COMPANY_INFO.mainVideoPoster}
              >
                <source src={COMPANY_INFO.mainVideoUrl} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            ) : (
              <img
                src={COMPANY_INFO.mainVideoPoster}
                alt="Newark Frontiers Impact Showcase"
                className="w-full h-[450px] sm:h-[540px] object-cover brightness-50"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-transparent to-primary-900/40 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 sm:p-12">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold max-w-2xl leading-tight mb-4">
                A Lifeline for Kenya's Micro-Businesses
              </h2>
              <p className="text-slate-200 text-base sm:text-lg max-w-xl mb-8">
                Empowering entrepreneurs with the financial tools they need to grow, sustain, and create jobs.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/gallery/success-stories" className="btn-gold">
                  <span>Explore Customer Stories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setIsVideoMuted(!isVideoMuted)}
                  className="btn-outline-white flex items-center gap-2"
                >
                  {isVideoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  <span>{isVideoMuted ? 'Unmute Audio' : 'Mute Audio'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SUCCESS STORIES PREVIEW */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                Customer Success Stories
              </h2>
              <p className="text-slate-600 mt-2">
                See how business owners across Kenya are scaling with Newark Frontiers.
              </p>
            </div>
            <Link
              to="/gallery/success-stories"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 hover:text-secondary-600 transition-colors"
            >
              <span>View all 10 stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUCCESS_STORIES.slice(0, 3).map((story) => (
              <div
                key={story.id}
                className="group card card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-secondary-600 shadow-md">
                      <Quote className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-secondary-50 text-secondary-800 text-xs font-bold mb-3">
                      {story.industry}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mb-2">{story.name}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">
                      "{story.description}"
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Verified Newark Borrower</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LATEST INSIGHTS & BLOGS */}
      <section className="py-20 bg-slate-100/70 border-t border-slate-200/60">
        <div className="container-custom">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                Latest News & Updates
              </h2>
              <p className="mt-2 text-slate-600">
                Stay informed with our latest business tips, branch expansions, and economic guides.
              </p>
            </div>
            <Link
              to="/blogs"
              className="btn-ghost !py-2.5 !px-5 text-sm"
            >
              <span>View all articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to={`/blogs?category=${post.category}`}
                className="group card card-hover overflow-hidden flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-900/85 text-secondary-300 text-xs font-bold backdrop-blur-sm">
                    {post.categoryName}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-xs text-slate-400 font-medium mb-2">
                      {post.date} • {post.readTime}
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 text-xs font-bold text-primary-600 flex items-center gap-1 group-hover:text-secondary-600 transition-colors">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM HIGH-CONVERSION CTA BANNER */}
      <section className="py-16 md:py-24 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
            Ready to Take Your Business to the <span className="text-gradient-gold">Next Level?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Apply online in minutes or visit one of our 55+ branches across Kenya. Our relationship officers are ready to assist you.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products/imarisha" className="btn-gold !px-8 !py-4 text-base w-full sm:w-auto">
              <span>Apply for a Loan Now</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/branches" className="btn-outline-white !px-8 !py-4 text-base w-full sm:w-auto">
              <span>Find Nearest Branch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
