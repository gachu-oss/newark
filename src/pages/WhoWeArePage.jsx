import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Shield,
  UserCheck,
  TrendingUp,
  Users,
  Eye,
  Target,
  Quote,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Calendar,
  MapPin,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import PageHero from '../components/ui/PageHero';
import AboutHeroNav from '../components/about/AboutHeroNav';
import { prefetchRoute } from '../routes';

const VALUE_ICONS = {
  Heart,
  Shield,
  UserCheck,
  TrendingUp,
  Users,
};

const QUICK_FACTS = [
  { label: 'Operating Since', value: COMPANY_INFO.founded, icon: Calendar },
  { label: 'Registered Credit-Only', value: COMPANY_INFO.registeredYear, icon: ShieldCheck },
  { label: 'Nationwide Reach', value: '55+ Branches', icon: MapPin },
  { label: 'Dedicated Team', value: COMPANY_INFO.employees, icon: Users },
];

export default function WhoWeArePage() {
  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="Empowering Kenya’s MSMEs Through"
        highlight="Smart Credit"
        description="Newark Frontiers Ltd champions the growth of micro, small, and medium enterprises through accessible financing, practical financial literacy, and nationwide branch support."
        breadcrumb={[{ label: 'About', to: '/about/who-we-are' }, { label: 'Who We Are' }]}
      >
        <AboutHeroNav
          current="/about/who-we-are"
          primaryTo="/products/imarisha"
          primaryLabel="Explore Loan Products"
          secondaryTo="/branches"
          secondaryLabel="Find Nearest Branch"
        />
      </PageHero>

      {/* 2. Institutional Overview & Operational Benchmarks */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Institutional Story & Quick Facts */}
            <div className="lg:col-span-7 flex">
              <div className="card p-7 sm:p-10 border-slate-200/80 bg-white w-full flex flex-col justify-between gap-8">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                    Registered Credit-Only Institution
                  </span>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                    About {COMPANY_INFO.name}
                  </h2>
                  <div className="mt-5 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                    <p>{COMPANY_INFO.aboutFullDescription}</p>
                    <p>{COMPANY_INFO.description}</p>
                  </div>
                </div>

                {/* Fact Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-100">
                  {QUICK_FACTS.map((fact) => {
                    const FactIcon = fact.icon;
                    return (
                      <div
                        key={fact.label}
                        className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5"
                      >
                        <FactIcon className="w-4 h-4 text-secondary-600 mb-2" />
                        <div className="font-display text-lg font-extrabold text-primary-500 leading-tight">
                          {fact.value}
                        </div>
                        <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                          {fact.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Operational Benchmarks */}
            <div className="lg:col-span-5 flex">
              <div className="card p-7 sm:p-9 border-slate-200/80 bg-white shadow-lift w-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                        Performance
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-extrabold text-primary-500">
                        Driving Measurable Impact
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider">
                      Verified
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 mt-3 mb-6">
                    Operational benchmarks in serving Kenyan entrepreneurs across our branch network.
                  </p>

                  <div className="space-y-4">
                    {COMPANY_INFO.impactGauges.map((gauge) => {
                      const radius = 26;
                      const circumference = 2 * Math.PI * radius;
                      const offset = circumference - (gauge.percentage / 100) * circumference;

                      return (
                        <div
                          key={gauge.label}
                          className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
                        >
                          <div className="relative w-16 h-16 flex-shrink-0 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
                              <circle
                                cx="32"
                                cy="32"
                                r={radius}
                                stroke="#e2e8f0"
                                strokeWidth="6"
                                fill="transparent"
                              />
                              <circle
                                cx="32"
                                cy="32"
                                r={radius}
                                stroke={gauge.color}
                                strokeWidth="6"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                strokeLinecap="round"
                                fill="transparent"
                              />
                            </svg>
                            <span className="absolute font-display text-sm font-extrabold text-primary-500">
                              {gauge.percentage}%
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="text-sm sm:text-base font-extrabold text-slate-900">
                              {gauge.label}
                            </div>
                            <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${gauge.percentage}%`,
                                  backgroundColor: gauge.color,
                                }}
                              />
                            </div>
                          </div>

                          <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-emerald-700 uppercase tracking-wider flex-shrink-0">
                            {gauge.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Audited MSME service standards</span>
                  <Link
                    to="/about/story"
                    onMouseEnter={() => prefetchRoute('/about/story')}
                    className="font-bold text-primary-600 hover:text-secondary-600 inline-flex items-center gap-1"
                  >
                    <span>Our journey</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership & Vision / Mission (Unified White Surface) */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-200/80">
        <div className="container-custom space-y-12">
          {/* CEO Word Card */}
          <div className="rounded-3xl overflow-hidden shadow-lift border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 bg-slate-50/40">
            <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[420px] bg-primary-900">
              <img
                src={COMPANY_INFO.ceo.image}
                alt={`${COMPANY_INFO.ceo.name}, ${COMPANY_INFO.ceo.role} of Newark Frontiers`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent lg:hidden" />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-center bg-white">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-11 h-11 rounded-2xl bg-secondary-100 text-secondary-700 flex items-center justify-center shadow-sm">
                  <Quote className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  Founder’s Note
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary-500 mb-5">
                A Word from Our CEO
              </h2>

              <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base italic">
                {COMPANY_INFO.ceo.quote.map((p, i) => (
                  <p key={i}>&ldquo;{p}&rdquo;</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-extrabold text-primary-900">
                    {COMPANY_INFO.ceo.name}
                  </div>
                  <div className="text-xs font-bold text-secondary-600 uppercase tracking-wider">
                    {COMPANY_INFO.ceo.role}, {COMPANY_INFO.name}
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Founding Vision</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vision & Mission Editorial Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Vision */}
            <div className="card p-8 sm:p-10 border-slate-200/80 bg-[#fdfbf2] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-400 text-primary-900 flex items-center justify-center shadow-sm">
                    <Eye className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-700">
                    Strategic Outlook
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 mb-3">
                  Our Vision
                </h3>
                <p className="text-base sm:text-lg font-semibold leading-relaxed text-slate-700">
                  {COMPANY_INFO.vision}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-secondary-300/60 text-xs font-bold uppercase tracking-widest text-secondary-700">
                Newark Frontiers Strategic Growth
              </div>
            </div>

            {/* Mission */}
            <div className="rounded-3xl p-8 sm:p-10 bg-mesh-navy text-white flex flex-col justify-between shadow-lift relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-400/20 text-secondary-400 flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-300">
                    Customer-First Commitment
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold mb-3 text-white">
                  Our Mission
                </h3>
                <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-200">
                  {COMPANY_INFO.mission}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 text-xs font-bold uppercase tracking-widest text-secondary-300 relative z-10">
                Accessibility, Affordability &amp; Trust
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values (Symmetrical 6-Card Grid) */}
      <section className="py-16 md:py-24 bg-[#f6f7fb]">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
              Our Principles
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
              Our Core Values
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              The ethical principles that guide every lending decision and client relationship across
              Kenya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_INFO.values.map((val, idx) => {
              const Icon = VALUE_ICONS[val.icon] || Shield;
              return (
                <div
                  key={val.title}
                  className="card card-hover p-7 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-display text-sm font-extrabold text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-primary-500 mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              );
            })}

            {/* 6th Balanced Card: Continue to Our Story */}
            <Link
              to="/about/story"
              onMouseEnter={() => prefetchRoute('/about/story')}
              onFocus={() => prefetchRoute('/about/story')}
              className="group rounded-3xl p-7 bg-mesh-navy text-white shadow-lift flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-400 text-primary-900 flex items-center justify-center shadow-sm">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary-400">
                    Since 2017
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-white mb-2">
                  Explore Our Story
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Watch our showcase and see how Newark Frontiers grew into 55+ branches nationwide.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-secondary-400 group-hover:text-secondary-300">
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Bottom High-Conversion CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Partner With a Team Built for <span className="text-gradient-gold">Your Growth</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our tailored MSME loan facilities or connect with any of our 55+ branches across
            Kenya.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products/imarisha"
              onMouseEnter={() => prefetchRoute('/products/imarisha')}
              onFocus={() => prefetchRoute('/products/imarisha')}
              className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Apply for a Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/partners"
              onMouseEnter={() => prefetchRoute('/partners')}
              onFocus={() => prefetchRoute('/partners')}
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
