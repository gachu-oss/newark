import React from 'react';

export default function SectionHeading({
  title,
  highlight,
  description,
  align = 'center',
  dark = false,
  action,
  className = '',
}) {
  const centered = align === 'center';
  return (
    <div
      className={`reveal mb-12 md:mb-16 ${
        action ? 'flex flex-col gap-6 md:flex-row md:items-end md:justify-between' : ''
      } ${centered && !action ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}
    >
      <div className={action ? 'max-w-2xl' : ''}>
        <h2
          className={`font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            dark ? 'text-white' : 'text-primary-500'
          }`}
        >
          {title}{' '}
          {highlight && (
            <span className={dark ? 'text-gradient-gold' : 'text-secondary-600'}>{highlight}</span>
          )}
        </h2>
        {description && (
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              dark ? 'text-slate-300' : 'text-slate-600'
            } ${centered && !action ? 'mx-auto max-w-2xl' : ''}`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}
