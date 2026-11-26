import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import SocialIcons from './ui/SocialIcons';
import { prefetchRoute } from '../routes';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Who We Are', to: '/about/who-we-are' },
  { label: 'Our Story', to: '/about/story' },
  { label: 'Find a Branch (55+ Locations)', to: '/branches' },
  { label: 'Customer Success Stories', to: '/gallery/success-stories' },
  { label: 'Careers', to: '/careers' },
];

const PRODUCT_LINKS = [
  { label: 'Imarisha Loan (Daily)', to: '/products/imarisha' },
  { label: 'Dumisha Loan (Weekly)', to: '/products/dumisha' },
  { label: 'Stawika Loan (KES 100K–1M)', to: '/products/stawika' },
];

function FooterLink({ to, children }) {
  return (
    <li>
      <Link
        to={to}
        onMouseEnter={() => prefetchRoute(to)}
        onFocus={() => prefetchRoute(to)}
        onTouchStart={() => prefetchRoute(to)}
        className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
      >
        <span className="h-px w-0 bg-secondary-400 transition-all duration-300 group-hover:w-3" />
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-primary-900 text-white">
      <div
        className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, rgba(210,180,30,0.12), transparent 72%)' }}
      />

      <div className="container-custom relative z-10">
        {/* Newsletter band */}
        <div className="reveal relative -mb-px grid gap-8 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Grow smarter with <span className="text-gradient-gold">Newark insights</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Subscribe to our newsletter for MSME financial tips, updates, and exclusive offers.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-300">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-400" />
              <span>Thank you for subscribing to Newark Frontiers!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xl sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button type="submit" className="btn-gold">
                <span>Subscribe</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-4">
            <Link to="/" className="group inline-flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt="Newark Logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl font-extrabold tracking-tight">Newark</span>
                <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-[0.28em] text-secondary-400">
                  Frontiers · Empowering SMEs
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Empowering micro, small, and medium enterprises across Kenya with accessible credit,
              flexible repayments, and practical financial literacy since 2017.
            </p>

            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Connect With Us
              </p>
              <SocialIcons
                className="gap-2"
                itemClassName="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary-400 hover:bg-secondary-400 hover:text-primary-900"
              />
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((l) => (
                <FooterLink key={l.to} to={l.to}>
                  {l.label}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold text-white">Loan Products</h3>
            <ul className="space-y-3">
              {PRODUCT_LINKS.map((l) => (
                <FooterLink key={l.to} to={l.to}>
                  {l.label}
                </FooterLink>
              ))}
            </ul>
            <Link
              to="/products/imarisha"
              onMouseEnter={() => prefetchRoute('/products/imarisha')}
              onFocus={() => prefetchRoute('/products/imarisha')}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-400 hover:text-secondary-300"
            >
              Apply online <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Head office */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-4">
            <h3 className="text-sm font-bold text-white">Head Office & Support</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-secondary-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="leading-relaxed">
                  Newark Towers, Kwa Nyasi Rd, Along Dagoretti Rd, Karen,
                  <br />
                  P.O. Box 24998-00502, Nairobi
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-secondary-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <a
                    href="tel:+254780193133"
                    className="block font-semibold text-white transition-colors hover:text-secondary-400"
                  >
                    {COMPANY_INFO.contact.phone}
                  </a>
                  <span className="text-xs text-slate-500">HR: {COMPANY_INFO.contact.hr}</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-secondary-400">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="break-all transition-colors hover:text-secondary-400"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-secondary-400">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="space-y-0.5 text-xs leading-relaxed">
                  <div>Mon – Fri: 8:00 AM – 5:30 PM</div>
                  <div>Saturday: 8:00 AM – 12:30 PM</div>
                </div>
              </li>
            </ul>

            {/* WhistleBlow */}
            <a
              href="tel:+254101964862"
              className="group flex items-center gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/[0.07] p-3.5 transition-colors hover:bg-rose-500/[0.12]"
            >
              <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-rose-500/20">
                <span className="absolute inset-0 rounded-full bg-rose-500/30 animate-ping-slow" />
                <AlertTriangle className="relative h-4 w-4 text-rose-300" />
              </span>
              <span className="flex-1 text-xs">
                <span className="block font-bold text-rose-200">WhistleBlow! Hotline</span>
                <span className="font-semibold text-white">{COMPANY_INFO.contact.whistleblowHotline}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-rose-300 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-slate-500 md:flex-row">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              to="/privacy"
              onMouseEnter={() => prefetchRoute('/privacy')}
              onFocus={() => prefetchRoute('/privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              onMouseEnter={() => prefetchRoute('/terms')}
              onFocus={() => prefetchRoute('/terms')}
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
            <Link
              to="/branches"
              onMouseEnter={() => prefetchRoute('/branches')}
              onFocus={() => prefetchRoute('/branches')}
              className="transition-colors hover:text-white"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized watermark wordmark positioned in the background behind footer content */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-4 sm:bottom-8 flex items-center justify-center overflow-hidden font-display text-[18vw] font-extrabold leading-none tracking-tighter text-white/[0.035] z-0"
      >
        NEWARK
      </div>
    </footer>
  );
}
