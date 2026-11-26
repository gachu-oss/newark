import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Handshake,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Send,
  ArrowLeft,
  Building2,
  Users,
  Heart,
  Globe,
  MapPin,
  Mail,
  User,
  Lock,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const COUNTRIES_LIST = [
  'Kenya',
  'Uganda',
  'Tanzania',
  'Rwanda',
  'Ethiopia',
  'South Africa',
  'Nigeria',
  'Ghana',
  'Egypt',
  'United Kingdom',
  'United States',
  'Canada',
  'United Arab Emirates',
  'Germany',
  'France',
  'Netherlands',
  'Switzerland',
  'India',
  'China',
  'Singapore',
  'Australia',
  'Other Country',
];

const COUNTRY_DIAL_CODES = [
  { code: '+254', flag: '🇰🇪', country: 'Kenya' },
  { code: '+256', flag: '🇺🇬', country: 'Uganda' },
  { code: '+255', flag: '🇹🇿', country: 'Tanzania' },
  { code: '+250', flag: '🇷🇼', country: 'Rwanda' },
  { code: '+251', flag: '🇪🇹', country: 'Ethiopia' },
  { code: '+27', flag: '🇿🇦', country: 'South Africa' },
  { code: '+234', flag: '🇳🇬', country: 'Nigeria' },
  { code: '+233', flag: '🇬🇭', country: 'Ghana' },
  { code: '+20', flag: '🇪🇬', country: 'Egypt' },
  { code: '+44', flag: '🇬🇧', country: 'United Kingdom' },
  { code: '+1', flag: '🇺🇸', country: 'United States' },
  { code: '+971', flag: '🇦🇪', country: 'United Arab Emirates' },
  { code: '+49', flag: '🇩🇪', country: 'Germany' },
  { code: '+33', flag: '🇫🇷', country: 'France' },
  { code: '+31', flag: '🇳🇱', country: 'Netherlands' },
  { code: '+41', flag: '🇨🇭', country: 'Switzerland' },
  { code: '+91', flag: '🇮🇳', country: 'India' },
  { code: '+86', flag: '🇨🇳', country: 'China' },
  { code: '+65', flag: '🇸🇬', country: 'Singapore' },
  { code: '+61', flag: '🇦🇺', country: 'Australia' },
];

export function PartnersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryCode, setCountryCode] = useState('+254');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [organization, setOrganization] = useState('');
  const [address, setAddress] = useState('');
  const [expectations, setExpectations] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formattedPhone = phone.trim().startsWith('+')
      ? phone.trim()
      : `${countryCode} ${phone.trim()}`;
    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(' ');

    await fetch('https://training.newarkfrontierstech.co.ke/tmsapp/applications/partner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orgName: organization.trim() || 'Individual / Non-specified',
        contactPerson: fullName,
        email,
        phone: formattedPhone,
        country: country || 'Kenya',
        address,
        notes: expectations,
      }),
    }).catch(() => null);
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="Partner With Newark Frontiers in"
        highlight="Kenya"
        description="Join over 500+ commercial, community, and financial partners collaborating to unlock growth for micro and small enterprises."
        breadcrumb={[{ label: 'Partners' }]}
      />

      {/* 2. Why Partner With Newark Frontiers? */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200/80">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a1d3f] tracking-tight mb-3">
              Why Partner With Newark Frontiers?
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Together, we can create lasting impact in communities across Africa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {/* Market Expansion */}
            <div className="group card card-hover p-8 bg-slate-50/60 hover:bg-white text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-secondary-400 flex items-center justify-center mb-6 shadow-sm ring-1 ring-slate-200/80 transition-all duration-300">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-secondary-600 mb-2.5">
                Market Expansion
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Access new markets and expand your reach across Sub-Saharan Africa
              </p>
            </div>

            {/* Shared Impact */}
            <div className="group card card-hover p-8 bg-slate-50/60 hover:bg-white text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-secondary-400 flex items-center justify-center mb-6 shadow-sm ring-1 ring-slate-200/80 transition-all duration-300">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-secondary-600 mb-2.5">
                Shared Impact
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Create meaningful social impact while growing your business
              </p>
            </div>

            {/* Strategic Alliance */}
            <div className="group card card-hover p-8 bg-slate-50/60 hover:bg-white text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-secondary-400 flex items-center justify-center mb-6 shadow-sm ring-1 ring-slate-200/80 transition-all duration-300">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-secondary-600 mb-2.5">
                Strategic Alliance
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Build long-term strategic partnerships for mutual growth
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Start Your Partnership Journey (Form Section) */}
      <section className="py-16 md:py-24 bg-[#f6f7fb]">
        <div className="container-custom max-w-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0a1d3f] tracking-tight mb-2">
              Start Your Partnership Journey
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Fill in your details below and our partnerships relationship team will be in touch within 24–48 hours.
            </p>
          </div>

          <div className="card p-8 sm:p-12 shadow-lift border border-slate-200 bg-white rounded-3xl">
            {/* Branded Card Header */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold shadow-xs">
                  <Handshake className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-primary-500">
                    Partnership Collaboration Desk
                  </h3>
                  <p className="text-[11px] text-slate-500">Official Institutional & Commercial Intake</p>
                </div>
              </div>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display text-2xl font-extrabold text-slate-900">
                  Proposal Received!
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                  Thank you, <strong>{[firstName, lastName].filter(Boolean).join(' ')}</strong>. Our partnerships desk has received your proposal
                  {organization.trim() ? <> on behalf of <strong>{organization.trim()}</strong></> : null} and will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFirstName('');
                    setMiddleName('');
                    setLastName('');
                    setCountryCode('+254');
                    setPhone('');
                    setEmail('');
                    setCountry('');
                    setOrganization('');
                    setAddress('');
                    setExpectations('');
                  }}
                  className="btn-primary text-sm !px-6 !py-3"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Name Fields (3 Columns) with icon */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      First Name <span className="text-secondary-500 font-bold">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="field !pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      Middle Name
                    </label>
                    <input
                      type="text"
                      value={middleName}
                      onChange={(e) => setMiddleName(e.target.value)}
                      placeholder="Middle Name (Optional)"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      Last Name <span className="text-secondary-500 font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      className="field"
                    />
                  </div>
                </div>

                {/* Row 2: Phone Number with Country Dial Code */}
                <div>
                  <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                    Phone / WhatsApp Number <span className="text-secondary-500 font-bold">*</span>
                  </label>
                  <div className="flex rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden focus-within:border-primary-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-primary-500/10 transition-all duration-200">
                    <div className="relative flex items-center bg-white border-r border-slate-200 px-3 flex-shrink-0">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent text-xs sm:text-sm font-semibold text-slate-800 pr-1.5 focus:outline-none cursor-pointer"
                        aria-label="Country Dial Code"
                      >
                        {COUNTRY_DIAL_CODES.map((c) => (
                          <option key={`${c.country}-${c.code}`} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className="w-full bg-transparent px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: Email Address with Mail icon */}
                <div>
                  <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                    Email Address <span className="text-secondary-500 font-bold">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="field !pl-10"
                    />
                  </div>
                </div>

                {/* Row 4: Country and Organization (2 Columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      Country <span className="text-secondary-500 font-bold">*</span>
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <select
                        required
                        value={country}
                        onChange={(e) => {
                          const selected = e.target.value;
                          setCountry(selected);
                          const match = COUNTRY_DIAL_CODES.find((c) => c.country === selected);
                          if (match) setCountryCode(match.code);
                        }}
                        className="field !pl-10 bg-slate-50/70 focus:bg-white cursor-pointer"
                      >
                        <option value="">Select Country</option>
                        {COUNTRIES_LIST.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="field-label !mb-0 text-slate-800 font-semibold text-xs uppercase tracking-wider">
                        Organization
                      </label>
                      <span className="text-[11px] text-slate-400 font-medium">Optional</span>
                    </div>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Organization Name"
                        className="field !pl-10"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 5: Address (OPTIONAL) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="field-label !mb-0 text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      Address
                    </label>
                    <span className="text-[11px] text-slate-400 font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Full Address (Optional)"
                      className="field !pl-10"
                    />
                  </div>
                </div>

                {/* Row 6: Partnership Expectations */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="field-label !mb-0 text-slate-800 font-semibold text-xs uppercase tracking-wider">
                      Partnership Expectations <span className="text-secondary-500 font-bold">*</span>
                    </label>
                    <span className="text-xs text-slate-400">Brief proposal or synergy</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={expectations}
                    onChange={(e) => setExpectations(e.target.value)}
                    placeholder="Tell us more about the partnership you're looking for, your goals, and how we can work..."
                    className="field"
                  />

                  {/* Quick Focus Tags */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 mr-1">Focus Areas:</span>
                    {[
                      'Debt Financing & Capital',
                      'Merchant Alliance',
                      'Agri-Value Chain',
                      'Community Impact',
                      'Digital Lending / API',
                    ].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          if (!expectations.includes(tag)) {
                            setExpectations((prev) => (prev ? `${prev}\n• Focus: ${tag}` : `• Focus: ${tag}`));
                          }
                        }}
                        className="rounded-full bg-slate-100 hover:bg-secondary-50 hover:text-secondary-800 hover:border-secondary-300 border border-slate-200/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 transition-colors"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Confidentiality / Trust Assurance */}
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                  <Lock className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                  <span>Proposals are treated with strict commercial confidentiality by Newark's Executive Board.</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full !py-4 text-base font-bold flex items-center justify-center gap-2 shadow-lift hover:brightness-105 active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Proposal...' : 'Submit Partnership Proposal'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title={isPrivacy ? 'Customer Data Privacy' : 'General Terms of'}
        highlight={isPrivacy ? 'Policy' : 'Service'}
        description={`${COMPANY_INFO.name} operates in strict compliance with the laws of Kenya and Central Bank of Kenya guidelines.`}
        breadcrumb={[{ label: isPrivacy ? 'Privacy Policy' : 'Terms of Service' }]}
      />

      {/* 2. Legal Policy Document */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-4xl">
          <div className="card p-8 sm:p-14 shadow-lift border border-slate-200 space-y-7 text-sm sm:text-base text-slate-700 leading-relaxed bg-white">
            <div className="flex items-center gap-3.5 pb-6 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                {isPrivacy ? (
                  <ShieldCheck className="w-6 h-6" />
                ) : (
                  <FileText className="w-6 h-6" />
                )}
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  {isPrivacy
                    ? 'Customer Data Protection & Privacy Commitment'
                    : 'General Terms & Conditions of Borrowing'}
                </h2>
              </div>
            </div>

            <p>
              <strong>{COMPANY_INFO.name}</strong> operates in strict compliance with the laws of the
              Republic of Kenya, Central Bank of Kenya (Non-Banking Credit & Credit-Only)
              regulations, and the Kenya Data Protection Act, 2019.
            </p>

            {isPrivacy ? (
              <>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg mb-2">
                    1. Information We Collect
                  </h3>
                  <p>
                    When you apply for an Imarisha, Dumisha, or Stawika credit facility, we collect
                    only the personal and business documentation required for KYC, creditworthiness
                    assessment, and regulatory compliance (including National ID, KRA PIN, Business
                    Permit / Registration, M-Pesa or Bank statements, and collateral records where applicable).
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg mb-2">
                    2. How We Use & Protect Your Data
                  </h3>
                  <p>
                    Your data is used strictly to evaluate your loan application, disburse funds,
                    administer repayments, and provide ongoing branch customer support. Newark
                    Frontiers adheres to strict confidentiality protocols and will never sell customer data to third-party advertisers.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg mb-2">
                    1. Transparent Loan Terms & Schedules
                  </h3>
                  <p>
                    All loan amounts, interest rates, administration fees, and repayment frequencies
                    (daily for Imarisha, weekly for Dumisha, or customized for Stawika) are disclosed
                    in plain language prior to loan agreement signing and disbursement.
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg mb-2">
                    2. Ethical Borrowing & Collections Standards
                  </h3>
                  <p>
                    Newark Frontiers upholds ethical, respectful, and dignified customer engagement
                    across all 55+ branches in Kenya, ensuring entrepreneurs feel empowered rather than burdened.
                  </p>
                </div>
              </>
            )}

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <span>Direct inquiries: {COMPANY_INFO.contact.email}</span>
              <Link to="/" className="btn-ghost !text-xs !py-2 !px-4 gap-1.5 font-bold">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Homepage</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
