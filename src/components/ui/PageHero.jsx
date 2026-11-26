import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Shared dark hero used at the top of every inner page.
 * The transparent navbar overlays it, so it carries its own top padding.
 */
export default function PageHero({
  title,
  highlight,
  description,
  breadcrumb = [],
  image,
  aside,
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-mesh-navy text-white">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/90 to-primary-900/60" />
        </div>
      )}
      <div className="absolute inset-0 bg-grid mask-fade-b pointer-events-none" />
      <div
        className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, rgba(210,180,30,0.22), transparent 72%)' }}
      />
      <div
        className="absolute bottom-[-30%] left-[-10%] h-[380px] w-[380px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, rgba(77,92,125,0.32), transparent 72%)' }}
      />

      <div className="container-custom relative z-10 pt-36 pb-16 md:pt-44 md:pb-24">
        <div className={`grid items-end gap-10 ${aside ? 'lg:grid-cols-12' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
            {breadcrumb.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-400"
              >
                <Link to="/" className="hover:text-secondary-300 transition-colors">
                  Home
                </Link>
                {breadcrumb.map((b) => (
                  <React.Fragment key={b.label}>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
                    {b.to ? (
                      <Link to={b.to} className="hover:text-secondary-300 transition-colors">
                        {b.label}
                      </Link>
                    ) : (
                      <span className="text-slate-200">{b.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}

            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
            </h1>

            {description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            )}

            {children && <div className="mt-8">{children}</div>}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary-400/40 to-transparent" />
    </section>
  );
}
