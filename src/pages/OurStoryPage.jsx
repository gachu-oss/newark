import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Lightbulb,
  Briefcase,
  Users,
  MapPin,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { cldImg, COMPANY_INFO } from '../data/siteData';
import PageHero from '../components/ui/PageHero';
import AboutHeroNav from '../components/about/AboutHeroNav';
import { prefetchRoute } from '../routes';

const STORY_IMAGES = [
  {
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781447886/p15_fhzzd4.jpg', 560),
    alt: 'Newark Frontiers Professional Team',
  },
  {
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781447790/P11_ndxefn.jpg', 560),
    alt: 'Newark Frontiers Helping Entrepreneurs',
  },
  {
    src: cldImg('https://res.cloudinary.com/mv6tu50b/image/upload/v1781447757/p6_bnvg6m.jpg', 560),
    alt: 'Community Market Vendors',
  },
  {
    src: cldImg(
      'https://res.cloudinary.com/mv6tu50b/image/upload/v1781501332/ec97c958-e780-4ee1-886a-b346406467de.png',
      560
    ),
    alt: 'Newark-Supported Business Growth',
  },
];

const ICON_MAP = {
  Briefcase,
  Users,
  MapPin,
};

const JOURNEY_MILESTONES = [
  {
    year: COMPANY_INFO.founded,
    title: 'Foundation in Kenya',
    description:
      'Started operations with a focused commitment to bridge the credit divide for micro and small enterprises.',
  },
  {
    year: COMPANY_INFO.registeredYear,
    title: 'Credit-Only Registration',
    description:
      'Formalized registration as a Credit-Only Institution combining tailored credit with practical business literacy.',
  },
  {
    year: '55+ Branches',
    title: 'Nationwide MSME Footprint',
    description:
      'Expanded across Nairobi Metro, Central & Eastern, Rift Valley, and Nyanza & Western to serve 250+ communities.',
  },
];

export default function OurStoryPage() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="Transforming Grassroots Enterprise in"
        highlight="Kenya"
        description="From a single vision to bridge the credit divide for MSMEs in 2017, to 55+ branches actively empowering businesses nationwide."
        breadcrumb={[{ label: 'About', to: '/about/who-we-are' }, { label: 'Our Story' }]}
      >
        <AboutHeroNav
          current="/about/story"
          primaryTo="/products/imarisha"
          primaryLabel="Apply for Your Loan"
          secondaryTo="/branches"
          secondaryLabel="Explore 55+ Branches"
        />
      </PageHero>

      {/* 2. Origin Narrative & Boardroom Showcase (Editorial Split) */}
      <section className="py-16 md:py-24">
        <div className="container-custom space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Narrative Card */}
            <div className="lg:col-span-6 flex">
              <div className="card p-7 sm:p-10 border-slate-200/80 bg-white w-full flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-50 text-secondary-800 text-xs font-extrabold mb-5">
                    <Lightbulb className="w-4 h-4 text-secondary-600" />
                    <span>Since {COMPANY_INFO.founded}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-500 leading-tight mb-5">
                    The Idea That Sparked a Movement
                  </h2>
                  <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                    <p>
                      Founded in 2017, Newark Frontiers Ltd emerged from a clear vision: to bridge
                      the financial gap for micro, small, and medium enterprises (MSMEs) across
                      Sub-Saharan Africa.
                    </p>
                    <p>
                      We believe every entrepreneur — from bustling market vendors to growing
                      workshop founders — deserves fair financial tools to turn ambition into reality.
                      Through accessible credit and practical financial literacy, we help
                      businesses grow, create jobs, and uplift communities.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-500">
                    Headquarters: Karen, Nairobi
                  </span>
                  <Link
                    to="/about/who-we-are"
                    onMouseEnter={() => prefetchRoute('/about/who-we-are')}
                    className="font-bold text-primary-600 hover:text-secondary-600 inline-flex items-center gap-1"
                  >
                    <span>See governance &amp; values</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Video Showcase */}
            <div className="lg:col-span-6 flex">
              <div className="relative rounded-3xl overflow-hidden shadow-lift border border-slate-200 bg-primary-900 w-full min-h-[360px] sm:min-h-[420px]">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  src={COMPANY_INFO.boardroomVideoUrl}
                  poster={COMPANY_INFO.mainVideoPoster}
                  preload="metadata"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/75 via-transparent to-primary-900/20 pointer-events-none" />

                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 rounded-full bg-primary-900/80 text-secondary-300 text-[11px] font-bold backdrop-blur-sm">
                    Inside Newark Towers
                  </span>
                </div>

                <div className="absolute bottom-5 right-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="btn-outline-white !py-2 !px-3.5 text-xs font-bold"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 mr-1.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 mr-1.5" />
                    )}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="btn-outline-white !py-2 !px-3.5 text-xs font-bold"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5 mr-1.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 mr-1.5" />
                    )}
                    <span>{isMuted ? 'Unmute' : 'Mute'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Story Numbers Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_INFO.storyNumbers.map((item) => {
              const Icon = ICON_MAP[item.icon] || Briefcase;
              return (
                <div
                  key={item.label}
                  className="card card-hover p-7 flex items-start gap-4 bg-white"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-primary-500">
                      {item.value}
                    </div>
                    <div className="text-sm font-bold text-secondary-600 mt-0.5">{item.label}</div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Milestones & Founding Manifesto (Unified White Surface) */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-200/80">
        <div className="container-custom space-y-14">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
              Key Milestones
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
              How Our Footprint Grew
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="card p-7 border-slate-200/80 bg-slate-50/70 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary-400 text-primary-900 text-xs font-extrabold mb-4">
                    {milestone.year}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-primary-500 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Editorial Manifesto Callout */}
          <div className="rounded-3xl p-8 sm:p-12 bg-[#fdfbf2] border border-secondary-300/60 max-w-5xl mx-auto text-center">
            <div className="w-11 h-11 rounded-2xl bg-secondary-400 text-primary-900 flex items-center justify-center mx-auto mb-5 shadow-sm">
              <Quote className="w-5 h-5" />
            </div>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto font-medium">
              &ldquo;Our journey began with a single mission: to empower entrepreneurs who are often
              overlooked by traditional financial institutions. From the vibrant markets of Nairobi
              to communities across Kenya, whether it’s a small stall growing into a thriving shop
              or an enterprise scaling to new heights, Newark Frontiers is proud to be the catalyst
              for sustainable growth.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 4. People & Communities in Pictures */}
      <section className="py-16 md:py-24 bg-[#f6f7fb]">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                In the Field
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                People Behind the Mission
              </h2>
            </div>
            <Link
              to="/gallery/all-media"
              onMouseEnter={() => prefetchRoute('/gallery/all-media')}
              onFocus={() => prefetchRoute('/gallery/all-media')}
              className="btn-ghost text-xs sm:text-sm !px-5 !py-2.5 self-start sm:self-auto"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STORY_IMAGES.map((img) => (
              <div
                key={img.src}
                className="group relative h-72 rounded-3xl overflow-hidden shadow-soft border border-slate-200 bg-white"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                  <span className="text-white text-xs font-bold">{img.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom High-Conversion Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white text-center relative overflow-hidden">
        <div className="container-custom max-w-3xl relative z-10 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Start Your <span className="text-gradient-gold">Success Story?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Join thousands of entrepreneurs across Kenya who have grown their businesses with
            Newark Frontiers.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products/imarisha"
              onMouseEnter={() => prefetchRoute('/products/imarisha')}
              onFocus={() => prefetchRoute('/products/imarisha')}
              className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Apply for Your Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contacts"
              onMouseEnter={() => prefetchRoute('/contacts')}
              onFocus={() => prefetchRoute('/contacts')}
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
