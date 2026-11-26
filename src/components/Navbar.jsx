import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Mail,
  PhoneCall,
  ChevronDown,
  Menu,
  X,
  Building2,
  BookOpen,
  Coins,
  Briefcase,
  Car,
  Image as ImageIcon,
  Award,
  Newspaper,
  Lightbulb,
  HeartHandshake,
  Sprout,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import SocialIcons from './ui/SocialIcons';
import { prefetchRoute } from '../routes';

const NAV_ITEMS = [
  {
    name: 'About',
    href: '/about',
    dropdown: [
      {
        name: 'Who We Are',
        desc: 'Mission, vision, values & leadership',
        href: '/about/who-we-are',
        icon: Building2,
      },
      {
        name: 'Our Story',
        desc: 'Our journey empowering MSMEs since 2017',
        href: '/about/story',
        icon: BookOpen,
      },
      {
        name: 'Partner With Us',
        desc: 'Commercial & institutional collaboration',
        href: '/partners',
        icon: HeartHandshake,
      },
    ],
  },
  {
    name: 'Our Loan Products',
    href: '/products',
    dropdown: [
      {
        name: 'Imarisha Loan',
        desc: 'Ksh 5,000 – 100,000 • Daily flexible repayments',
        href: '/products/imarisha',
        icon: Coins,
      },
      {
        name: 'Dumisha Loan',
        desc: 'Ksh 20,000 – 100,000 • Weekly repayments',
        href: '/products/dumisha',
        icon: Briefcase,
      },
      {
        name: 'Stawika Loan',
        desc: 'Ksh 100,000 – 1,000,000 • Enterprise & Logbook',
        href: '/products/stawika',
        icon: Car,
      },
    ],
  },
  { name: 'Branches', href: '/branches' },
  {
    name: 'Gallery',
    href: '/gallery',
    dropdown: [
      {
        name: 'All Media',
        desc: 'Photos from our branches, team & fieldwork',
        href: '/gallery/all-media',
        icon: ImageIcon,
      },
      {
        name: 'Success Stories',
        desc: 'Real Kenyan entrepreneurs transformed',
        href: '/gallery/success-stories',
        icon: Award,
      },
    ],
  },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contacts' },
  {
    name: 'Blog',
    href: '/blogs',
    navigateOnClick: true,
    dropdown: [
      {
        name: 'News & Events',
        desc: 'Company updates & new branch launches',
        href: '/blogs?category=news-and-events',
        icon: Newspaper,
      },
      {
        name: 'Financial Tips & Advice',
        desc: 'Practical cash-flow & business literacy',
        href: '/blogs?category=financial-tips-and-advice',
        icon: Lightbulb,
      },
      {
        name: 'Stories of Impact',
        desc: 'How tailored credit changes lives',
        href: '/blogs?category=stories-of-impact',
        icon: HeartHandshake,
      },
      {
        name: 'Rooted in Impact',
        desc: 'Sustainable lending & community growth',
        href: '/blogs?category=rooted-in-impact',
        icon: Sprout,
      },
    ],
  },
];

function BrandMark({ light }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-soft ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <img
          src={COMPANY_INFO.logoUrl}
          alt="Newark Logo"
          width={36}
          height={36}
          className="h-8 w-8 object-contain"
        />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-xl font-extrabold tracking-tight transition-colors duration-300 ${
            light ? 'text-white' : 'text-primary-500'
          }`}
        >
          Newark
        </span>
        <span
          className={`mt-1 block text-[9.5px] font-bold uppercase tracking-[0.28em] transition-colors duration-300 ${
            light ? 'text-secondary-400' : 'text-secondary-600'
          }`}
        >
          Frontiers · SMEs
        </span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setScrolled(window.scrollY > 24);
  }, [location.pathname, location.search]);

  // Lock page scroll while the mobile drawer is open, close menus on Escape
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const prefetchNavItem = (item) => {
    prefetchRoute(item.href);
    item.dropdown?.forEach((sub) => prefetchRoute(sub.href));
  };

  const handleMouseEnter = (idx, item) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(idx);
    prefetchNavItem(item);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 160);
  };

  // Every page opens on a dark hero, so the bar starts "light-on-dark"
  const onDark = !scrolled;

  const linkClass = (isActive) =>
    `flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-semibold transition-all duration-200 ${
      onDark
        ? isActive
          ? 'bg-white/10 text-white'
          : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
        : isActive
          ? 'bg-primary-50 text-primary-500'
          : 'text-slate-600 hover:bg-slate-100 hover:text-primary-500'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar — collapses once the visitor starts scrolling */}
      <div
        className={`overflow-hidden border-b text-white transition-all duration-500 ${
          scrolled
            ? 'max-h-0 border-transparent opacity-0 pointer-events-none'
            : 'max-h-12 border-white/[0.06] bg-primary-900/60 opacity-100 backdrop-blur-md'
        }`}
      >
        <div className="container-custom flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-slate-300 transition-colors hover:text-secondary-300"
            >
              <PhoneCall className="h-3.5 w-3.5 text-secondary-400" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary-400">
                Hotline
              </span>
              <span className="font-semibold text-white">{COMPANY_INFO.contact.hotline}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-secondary-300 sm:flex"
            >
              <Mail className="h-3.5 w-3.5 text-secondary-400" />
              <span>{COMPANY_INFO.contact.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3.5 sm:gap-5">
            <Link
              to="/partners"
              onMouseEnter={() => prefetchRoute('/partners')}
              onFocus={() => prefetchRoute('/partners')}
              className="group inline-flex items-center gap-1.5 rounded-full bg-secondary-400 px-3.5 py-1 text-xs font-bold text-primary-900 shadow-sm transition-all duration-300 hover:bg-secondary-300 hover:scale-105 active:scale-95"
            >
              <span>Partner With Us</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <SocialIcons
              className="hidden gap-3.5 sm:flex"
              itemClassName="text-slate-400 transition-colors hover:text-secondary-400 [&_svg]:h-3.5 [&_svg]:w-3.5"
            />
          </div>
        </div>
      </div>

      {/* Main navigation — transparent on hero, floating glass pill on scroll */}
      <div className={`transition-all duration-500 ${scrolled ? 'pt-3' : 'pt-0'}`}>
        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
          <div
            className={`flex items-center justify-between rounded-2xl border transition-all duration-500 ${
              scrolled
                ? 'border-slate-200/70 bg-white/85 px-3 py-2 shadow-lift backdrop-blur-xl sm:px-4'
                : 'border-transparent px-1 py-4 sm:px-2'
            }`}
          >
            <Link to="/" className="group" aria-label="Newark Frontiers home">
              <BrandMark light={onDark} />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-0.5 lg:flex">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  location.pathname === item.href ||
                  (item.href !== '/' && location.pathname.startsWith(item.href));
                const isOpen = openDropdown === idx;

                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() =>
                      item.dropdown ? handleMouseEnter(idx, item) : prefetchRoute(item.href)
                    }
                    onMouseLeave={() => item.dropdown && handleMouseLeave()}
                  >
                    {item.dropdown ? (
                      item.navigateOnClick ? (
                        <Link
                          to={item.href}
                          onFocus={() => prefetchNavItem(item)}
                          className={linkClass(isActive)}
                        >
                          {item.name}
                          <ChevronDown
                            className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setOpenDropdown(isOpen ? null : idx);
                            prefetchNavItem(item);
                          }}
                          onFocus={() => prefetchNavItem(item)}
                          aria-expanded={isOpen}
                          className={linkClass(isActive)}
                        >
                          {item.name}
                          <ChevronDown
                            className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )
                    ) : (
                      <Link
                        to={item.href}
                        onFocus={() => prefetchRoute(item.href)}
                        onTouchStart={() => prefetchRoute(item.href)}
                        className={linkClass(isActive)}
                      >
                        {item.name}
                      </Link>
                    )}

                    {/* Dropdown Menu */}
                    {item.dropdown && isOpen && (
                      <div
                        onMouseEnter={() => {
                          if (timeoutRef.current) clearTimeout(timeoutRef.current);
                        }}
                        onMouseLeave={handleMouseLeave}
                        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                      >
                        <div className="w-[340px] origin-top rounded-2xl border border-slate-200/80 bg-white p-2 shadow-lift animate-dropdown-in">
                          {item.dropdown.map((sub) => {
                            const Icon = sub.icon;
                            return (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                onMouseEnter={() => prefetchRoute(sub.href)}
                                onFocus={() => prefetchRoute(sub.href)}
                                className="group/sub flex items-center gap-3.5 rounded-xl p-3 transition-colors hover:bg-slate-50"
                              >
                                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-500 transition-all duration-300 group-hover/sub:bg-primary-500 group-hover/sub:text-secondary-400">
                                  <Icon className="h-[18px] w-[18px]" />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-bold text-slate-900">
                                    {sub.name}
                                  </span>
                                  {sub.desc && (
                                    <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                      {sub.desc}
                                    </span>
                                  )}
                                </span>
                                <ArrowUpRight className="h-4 w-4 -translate-x-1 text-slate-300 opacity-0 transition-all duration-300 group-hover/sub:translate-x-0 group-hover/sub:text-secondary-600 group-hover/sub:opacity-100" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden items-center gap-2 lg:flex">
              <Link
                to="/branches"
                onMouseEnter={() => prefetchRoute('/branches')}
                onFocus={() => prefetchRoute('/branches')}
                className={`${onDark ? 'btn-outline-white' : 'btn-ghost'} !px-4 !py-2.5`}
              >
                <span>Branches</span>
              </Link>
              <Link
                to="/products/imarisha"
                onMouseEnter={() => prefetchRoute('/products/imarisha')}
                onFocus={() => prefetchRoute('/products/imarisha')}
                className="btn-gold group !px-5 !py-2.5"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  onDark
                    ? 'bg-white text-primary-500 hover:bg-slate-100'
                    : 'bg-primary-500 text-white hover:bg-primary-700'
                }`}
                aria-label="Open Menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-primary-900/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-hidden bg-mesh-navy text-white shadow-2xl animate-slide-in-right">
            <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Link to="/" onClick={() => setMobileOpen(false)} className="group">
                <BrandMark light />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"
                aria-label="Close Menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="relative flex-1 space-y-1 overflow-y-auto px-4 py-5">
              {NAV_ITEMS.map((item, idx) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileAccordion(mobileAccordion === idx ? null : idx);
                          prefetchNavItem(item);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-semibold transition-colors ${
                          mobileAccordion === idx ? 'bg-white/[0.06] text-white' : 'text-slate-200 hover:bg-white/[0.04]'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            mobileAccordion === idx ? 'rotate-180 text-secondary-400' : 'text-slate-500'
                          }`}
                        />
                      </button>
                      {mobileAccordion === idx && (
                        <div className="mt-1 space-y-1 pb-2 pl-2 animate-fade-in">
                          {item.dropdown.map((sub) => {
                            const Icon = sub.icon;
                            return (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                onTouchStart={() => prefetchRoute(sub.href)}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.06]"
                              >
                                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-secondary-400/10 text-secondary-400 ring-1 ring-secondary-400/20">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-white">{sub.name}</span>
                                  {sub.desc && (
                                    <span className="block text-xs text-slate-400">{sub.desc}</span>
                                  )}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href}
                      onTouchStart={() => prefetchRoute(item.href)}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-3 text-base font-semibold text-slate-200 transition-colors hover:bg-white/[0.04]"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="relative space-y-3 border-t border-white/10 p-5">
              <Link
                to="/products/imarisha"
                onTouchStart={() => prefetchRoute('/products/imarisha')}
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full"
              >
                <span>Apply for a Loan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400">
                <span>Hotline: {COMPANY_INFO.contact.hotline}</span>
                <SocialIcons
                  className="gap-3"
                  itemClassName="text-slate-400 hover:text-secondary-400 [&_svg]:h-3.5 [&_svg]:w-3.5"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
