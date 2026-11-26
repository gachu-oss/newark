import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import {
  Wallet,
  Clock,
  Percent,
  ShieldCheck,
  FileText,
  Building2,
  Headphones,
  Award,
  TrendingUp,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Quote,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { LOAN_PRODUCTS } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const BENEFIT_ICONS = {
  Wallet,
  Clock,
  Percent,
  ShieldCheck,
  FileText,
  Building2,
  Headphones,
  Award,
  TrendingUp,
};

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function LoanProductPage() {
  const { productId } = useParams();
  const [searchParams] = useSearchParams();
  const product = LOAN_PRODUCTS[productId] || LOAN_PRODUCTS.imarisha;

  const formRef = useRef(null);

  const [amount, setAmount] = useState(product.defaultAmount);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    const queryAmount = Number(searchParams.get('amount'));
    if (
      queryAmount &&
      queryAmount >= product.minAmount &&
      queryAmount <= product.maxAmount
    ) {
      setAmount(queryAmount);
    } else {
      setAmount(product.defaultAmount);
    }
    setSubmittedData(null);
    setError('');
    setCaptchaCode(generateCaptcha());
    setCaptchaInput('');
  }, [product, searchParams]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      setError('Verification code does not match. Please try again.');
      return;
    }

    setSubmitting(true);
    try {
      await fetch('https://training.newarkfrontierstech.co.ke/tmsapp/applications/loan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product: product.id,
          full_name: fullName,
          phone,
          email,
          loan_amount: amount,
          location,
        }),
      }).catch(() => null);

      setSubmittedData({
        reference: `NF-${Math.floor(100000 + Math.random() * 900000)}`,
        fullName,
        phone,
        amount,
        location,
        productName: product.name,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title={product.name}
        highlight={`(${product.range})`}
        description={product.tagline}
        breadcrumb={[
          { label: 'Products', to: '/products/imarisha' },
          { label: product.name },
        ]}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToForm}
              className="btn-gold !px-6 !py-3 text-sm"
            >
              <span>Apply for {product.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link to="/branches" className="btn-outline-white !px-6 !py-3 text-sm">
              <span>Find Nearest Branch</span>
            </Link>
          </div>

          {/* Product Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {Object.values(LOAN_PRODUCTS).map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  p.id === product.id
                    ? 'bg-white text-primary-900 shadow-soft'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {p.name} · {p.range}
              </Link>
            ))}
          </div>
        </div>
      </PageHero>

      {/* 2. Balanced Product Overview & Application Form */}
      <section id="apply" ref={formRef} className="py-16 md:py-24 scroll-mt-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Rich Product Overview Card */}
            <div className="lg:col-span-7 flex">
              <div className="card overflow-hidden shadow-lift border border-slate-200/80 bg-white w-full flex flex-col justify-between">
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-primary-900">
                    <img
                      src={product.image}
                      alt={product.name}
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/35 to-transparent flex items-end p-6 sm:p-8">
                      <div className="space-y-1.5">
                        {product.badge && (
                          <span className="inline-block px-3 py-1 rounded-full bg-secondary-400 text-primary-900 text-[11px] font-extrabold">
                            {product.badge}
                          </span>
                        )}
                        <div className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                          {product.range}
                        </div>
                        <div className="text-xs sm:text-sm text-secondary-300 font-semibold">
                          Repayment cycle: {product.repaymentFrequency}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-6">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 mb-3">
                        What is {product.name}?
                      </h2>
                      <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                        {product.whatIsParagraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>
                    </div>

                    {product.features?.length > 0 && (
                      <div className="pt-4 border-t border-slate-100">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                          Key Facility Highlights
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {product.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100"
                            >
                              <CheckCircle2 className="w-4 h-4 text-secondary-600 flex-shrink-0 mt-0.5" />
                              <span className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                                {feat}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.collateralNote && (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span>{product.collateralNote}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Compare Strip */}
                <div className="px-6 sm:px-8 py-4 bg-slate-50/90 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-500">Compare facilities:</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {Object.values(LOAN_PRODUCTS).map((other) => (
                      <Link
                        key={other.id}
                        to={`/products/${other.id}`}
                        className={`px-3 py-1 rounded-full font-bold transition-colors ${
                          other.id === product.id
                            ? 'bg-primary-500 text-secondary-400'
                            : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-300 hover:text-primary-600'
                        }`}
                      >
                        {other.name.replace(' Loan', '')}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Instant Loan Application Form */}
            <div className="lg:col-span-5 flex">
              <div className="card p-6 sm:p-8 shadow-lift border border-slate-200/80 bg-white w-full flex flex-col justify-between">
                <div>
                  <div className="rounded-2xl bg-mesh-navy text-white p-5 mb-6 text-center shadow-soft relative overflow-hidden">
                    <div className="relative z-10">
                      <span className="text-[11px] uppercase tracking-widest text-secondary-400 font-bold block mb-1">
                        Instant Loan Application
                      </span>
                      <div className="text-xs text-slate-300">Selected Facility Amount</div>
                      <div className="font-display text-3xl font-extrabold text-white mt-1">
                        Ksh {Number(amount || 0).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {submittedData ? (
                    <div className="py-8 text-center space-y-4 animate-fade-in">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <h3 className="font-display text-2xl font-extrabold text-slate-900">
                        Application Received!
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <strong>{submittedData.fullName}</strong>. Your{' '}
                        <strong>{submittedData.productName}</strong> application for{' '}
                        <strong>Ksh {Number(submittedData.amount).toLocaleString()}</strong> in{' '}
                        <strong>{submittedData.location}</strong> has been logged.
                      </p>
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                        <div className="text-slate-500 font-semibold">Reference Number</div>
                        <div className="font-display text-lg font-extrabold text-primary-600">
                          {submittedData.reference}
                        </div>
                        <div className="text-slate-500 pt-1">
                          A local Newark relationship officer will contact you on{' '}
                          <strong>{submittedData.phone}</strong> within 24–48 hours.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="btn-primary w-full py-3.5 text-sm"
                      >
                        Submit Another Application
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label htmlFor="loan-full-name" className="field-label">
                          Full Name *
                        </label>
                        <input
                          id="loan-full-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Margaret Wanjiru"
                          className="field"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="loan-phone" className="field-label">
                            Phone Number *
                          </label>
                          <input
                            id="loan-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="07XX XXX XXX"
                            className="field"
                          />
                        </div>
                        <div>
                          <label htmlFor="loan-email" className="field-label">
                            Email (Optional)
                          </label>
                          <input
                            id="loan-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@email.com"
                            className="field"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <label htmlFor="loan-amount" className="field-label !mb-0">
                            Loan Amount (KES) *
                          </label>
                          <span className="text-[11px] font-semibold text-slate-500">
                            Ksh {product.minAmount.toLocaleString()} –{' '}
                            {product.maxAmount.toLocaleString()}
                          </span>
                        </div>
                        <input
                          id="loan-amount"
                          type="number"
                          required
                          min={product.minAmount}
                          max={product.maxAmount}
                          step={product.stepAmount}
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder={`e.g. ${product.defaultAmount.toLocaleString()}`}
                          className="field font-bold text-primary-900"
                        />
                      </div>

                      <div>
                        <label htmlFor="loan-location" className="field-label">
                          Business Town / Location *
                        </label>
                        <input
                          id="loan-location"
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Karen, Ngong, Thika, Eldoret..."
                          className="field"
                        />
                      </div>

                      <div>
                        <label htmlFor="loan-captcha" className="field-label">
                          Security Verification *
                        </label>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex-1 bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-4 font-mono text-lg font-extrabold tracking-[0.3em] text-primary-800 text-center select-none shadow-inner">
                            {captchaCode}
                          </div>
                          <button
                            type="button"
                            onClick={() => setCaptchaCode(generateCaptcha())}
                            className="p-3 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                            aria-label="Refresh verification code"
                            title="Refresh verification code"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          id="loan-captcha"
                          type="text"
                          required
                          value={captchaInput}
                          onChange={(e) => setCaptchaInput(e.target.value)}
                          placeholder="Type the 5 characters above"
                          className="field"
                        />
                      </div>

                      {error && (
                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-gold w-full !py-4 text-sm sm:text-base font-extrabold uppercase tracking-wider"
                      >
                        {submitting ? 'Submitting Application...' : 'Apply for Loan Now'}
                      </button>
                    </form>
                  )}
                </div>

                <p className="text-[11px] text-center text-slate-400 mt-5 pt-4 border-t border-slate-100 inline-flex items-center justify-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Protected under the Kenya Data Protection Act, 2019.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Benefits & 4-Step Process (Unified White Section) */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-200/80">
        <div className="container-custom">
          {/* Benefits */}
          <div>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Facility Advantages
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                {product.benefitsTitle}
              </h2>
              <p className="mt-3 text-slate-600 text-base sm:text-lg">{product.benefitsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {product.benefits.map((b) => {
                const Icon = BENEFIT_ICONS[b.icon] || Wallet;
                return (
                  <div
                    key={b.title}
                    className="card card-hover p-7 flex flex-col justify-between bg-slate-50/70"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5 shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-primary-500 mb-2">
                        {b.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{b.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="my-14 md:my-16 border-t border-slate-200/80" />

          {/* How It Works */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Simple Process
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                How {product.name} Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {product.steps.map((s) => (
                <div
                  key={s.step}
                  className="card card-hover p-6 flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-secondary-400 text-primary-900 font-extrabold flex items-center justify-center text-sm mb-5 shadow-sm">
                      0{s.step}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-primary-500 mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Eligibility, Documents & Entrepreneur Testimonials */}
      <section className="py-16 md:py-24 bg-[#f6f7fb]">
        <div className="container-custom space-y-20">
          {/* Eligibility & Required Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            <div className="card p-7 sm:p-9 border-slate-200/80 bg-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  Qualification
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-primary-500 mb-6">
                  Eligibility Criteria
                </h3>
                <ul className="space-y-4">
                  {product.eligibility.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl p-7 sm:p-9 bg-mesh-navy text-white shadow-lift relative overflow-hidden flex flex-col justify-between">
              <div className="relative z-10">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-400">
                  Checklist
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white mb-6">
                  Required Documents
                </h3>
                <ul className="space-y-4">
                  {product.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-200"
                    >
                      <CheckCircle2 className="w-5 h-5 text-secondary-400 flex-shrink-0 mt-0.5" />
                      <span
                        className={
                          req.toLowerCase().includes('logbook')
                            ? 'font-extrabold text-secondary-300 underline decoration-secondary-400/50'
                            : 'font-medium'
                        }
                      >
                        {req}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Borrower Voices
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                What Entrepreneurs Say About {product.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {product.testimonials.map((t) => (
                <div
                  key={t.name}
                  className="card card-hover p-7 flex flex-col justify-between bg-white"
                >
                  <div>
                    <Quote className="w-8 h-8 text-secondary-400 mb-4" />
                    <p className="text-sm text-slate-600 italic leading-relaxed mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-4">
                    <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-secondary-600 font-semibold">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom High-Conversion CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Prefer Applying <span className="text-gradient-gold">In Person?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Visit any of our 55+ branches across Kenya to speak with a relationship officer or
            complete your {product.name} application above.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/branches" className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto">
              <span>Find Nearest Branch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={scrollToForm}
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Apply Online Above</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
