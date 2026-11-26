import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Building2, HeartHandshake } from 'lucide-react';
import { prefetchRoute } from '../../routes';

const ABOUT_TABS = [
  { label: 'Who We Are', to: '/about/who-we-are', icon: Building2 },
  { label: 'Our Story', to: '/about/story', icon: BookOpen },
  { label: 'Partner With Us', to: '/partners', icon: HeartHandshake },
];

export default function AboutHeroNav({
  current,
  primaryTo = '/products/imarisha',
  primaryLabel = 'Explore Loan Products',
  secondaryTo = '/branches',
  secondaryLabel = 'Find Nearest Branch',
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          to={primaryTo}
          onMouseEnter={() => prefetchRoute(primaryTo)}
          onFocus={() => prefetchRoute(primaryTo)}
          className="btn-gold !px-6 !py-3 text-sm"
        >
          <span>{primaryLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to={secondaryTo}
          onMouseEnter={() => prefetchRoute(secondaryTo)}
          onFocus={() => prefetchRoute(secondaryTo)}
          className="btn-outline-white !px-6 !py-3 text-sm"
        >
          <span>{secondaryLabel}</span>
        </Link>
      </div>

      {/* About Section Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-2">
        {ABOUT_TABS.map((tab) => {
          const TabIcon = tab.icon;
          const isCurrent = tab.to === current;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              onMouseEnter={() => prefetchRoute(tab.to)}
              onFocus={() => prefetchRoute(tab.to)}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                isCurrent
                  ? 'bg-white text-primary-900 shadow-soft'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
