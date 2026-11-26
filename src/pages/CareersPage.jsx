import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Upload,
  Send,
  CheckCircle2,
  Users,
  TrendingUp,
  HeartHandshake,
  Briefcase,
  ArrowRight,
  ArrowLeft,
  X,
  MapPin,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react';
import { COMPANY_INFO, CAREER_OPENINGS } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const BRANCH_REGIONS = [
  'Nairobi & Metropolitan (Karen HQ, Thika, Kitengela, Ruiru, etc.)',
  'Central & Eastern (Nyeri, Embu, Nanyuki, Wote, etc.)',
  'Rift Valley (Eldoret, Kericho, Kitale, Narok, etc.)',
  'Nyanza & Western (Kisumu, Kakamega, Bungoma, Homabay, etc.)',
  'Any Branch / Open to Relocation',
];

const WHY_NEWARK_CAREERS = [
  {
    title: 'Purpose-Driven Impact',
    description:
      'Support grassroots entrepreneurs directly, helping build resilient local enterprises across 55+ Kenyan towns.',
    icon: HeartHandshake,
  },
  {
    title: 'Structured Growth & Mentorship',
    description:
      'Hands-on credit training, branch leadership mentorship, and clear advancement paths as our network expands.',
    icon: TrendingUp,
  },
  {
    title: 'Collaborative Nationwide Team',
    description:
      'Work alongside driven field and branch professionals united around dignified service and accountability.',
    icon: Users,
  },
];

const HIRING_STEPS = [
  {
    step: '01',
    title: 'Submit Your Application',
    description:
      'Select an open role or our general talent pool, attach your CV, and indicate your preferred Kenyan region.',
  },
  {
    step: '02',
    title: 'HR Screening & Interview',
    description:
      'Shortlisted candidates are contacted directly by our HR desk for telephone screening and branch interviews.',
  },
  {
    step: '03',
    title: 'Induction & Placement',
    description:
      'Successful applicants complete product & credit compliance training and join a branch team near them.',
  },
];

function renderFormattedItem(text) {
  const idx = text.indexOf(' – ');
  if (idx === -1) return text;
  const lead = text.slice(0, idx);
  const rest = text.slice(idx + 3);
  return (
    <>
      <strong className="font-bold text-slate-900">{lead}:</strong> {rest}
    </>
  );
}

export default function CareersPage() {
  const { jobId } = useParams();
  const singleJob = jobId ? CAREER_OPENINGS.find((j) => j.id === jobId) : null;

  const openingsRef = useRef(null);

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(
    singleJob ? singleJob.title : CAREER_OPENINGS[0].title
  );

  useEffect(() => {
    if (singleJob) {
      setSelectedRole(singleJob.title);
    }
  }, [singleJob]);

  // Close modal on Escape and lock body scroll while open
  useEffect(() => {
    if (!isApplyModalOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsApplyModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isApplyModalOpen]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [coverLetterText, setCoverLetterText] = useState('');
  const [cvFile, setCvFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedRole, setSubmittedRole] = useState('');

  const openApplyModal = (roleTitle) => {
    if (roleTitle) setSelectedRole(roleTitle);
    setSubmitted(false);
    setIsApplyModalOpen(true);
  };

  const closeApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedRole(selectedRole);
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setRegion('');
    setCoverLetterText('');
    setCvFile(null);
  };

  const scrollToOpenings = () => {
    openingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ------------------------------------------------------------------
     SHARED APPLICATION MODAL
     ------------------------------------------------------------------ */
  const renderApplyModal = () => {
    if (!isApplyModalOpen) return null;

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-modal-title"
        onClick={closeApplyModal}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-900/70 backdrop-blur-sm animate-fade-in"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-lift border border-slate-200 animate-modal-in"
        >
          {/* Modal Header */}
          <div className="p-6 bg-mesh-navy text-white flex items-start justify-between gap-4">
            <div>
              <h3
                id="career-modal-title"
                className="font-display text-2xl font-extrabold text-white"
              >
                Submit Your Application
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Applying for:{' '}
                <strong className="text-secondary-400 font-bold">{selectedRole}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={closeApplyModal}
              aria-label="Close application modal"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1">
            {submitted ? (
              <div className="py-8 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-display text-2xl font-extrabold text-slate-900">
                  Application Logged Successfully!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{fullName}</strong>. Your application for{' '}
                  <strong className="text-primary-600">{submittedRole || selectedRole}</strong> has
                  been received by the Newark Frontiers HR recruitment team.
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-xs text-slate-500 space-y-1 text-left">
                  <p>
                    HR Inquiries:{' '}
                    <strong className="text-slate-800">{COMPANY_INFO.contact.hr}</strong>
                  </p>
                  <p>
                    Email:{' '}
                    <strong className="text-slate-800">{COMPANY_INFO.contact.email}</strong>
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="btn-ghost text-xs !py-2.5 !px-4"
                  >
                    Submit Another
                  </button>
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="btn-primary text-xs !py-2.5 !px-6"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="field-label">Position You Are Applying For *</label>
                  <select
                    required
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="field bg-white font-medium"
                  >
                    {CAREER_OPENINGS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title} — {job.vacancies}
                      </option>
                    ))}
                    <option value="General Talent Pool / Other Role">
                      General Talent Pool / Other Role
                    </option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Grace Wanjiku Kariuki"
                    className="field"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">Preferred Branch Region (Optional)</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="field bg-white"
                  >
                    <option value="">Select preferred region (Optional)</option>
                    {BRANCH_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="field-label">Resume / CV *</label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-primary-500 rounded-2xl p-5 cursor-pointer bg-slate-50/70 hover:bg-primary-50/30 transition-colors">
                    <Upload className="w-7 h-7 text-primary-600 mb-1.5" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 text-center">
                      {cvFile ? cvFile.name : 'Click to select or drop your CV file'}
                    </span>
                    <span className="text-[11px] text-slate-400 mt-1">
                      PDF, DOC, DOCX (Up to 10MB)
                    </span>
                    <input
                      type="file"
                      required={!cvFile}
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="field-label">Cover Letter Note (Optional)</label>
                  <textarea
                    rows={3}
                    value={coverLetterText}
                    onChange={(e) => setCoverLetterText(e.target.value)}
                    placeholder="Briefly describe your experience and why you are a strong fit..."
                    className="field"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 leading-relaxed">
                  <span className="font-bold">Recruitment Advisory:</span> Newark Frontiers does not
                  charge any application or interview fees. Direct HR inquiries:{' '}
                  <strong>{COMPANY_INFO.contact.hr}</strong> •{' '}
                  <strong>{COMPANY_INFO.contact.email}</strong>.
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="btn-ghost text-xs !py-2.5 !px-4"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary text-xs !py-2.5 !px-6"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Application</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  /* ------------------------------------------------------------------
     SINGLE JOB DETAIL VIEW (/careers/:jobId)
     ------------------------------------------------------------------ */
  if (singleJob) {
    const otherRoles = CAREER_OPENINGS.filter((j) => j.id !== singleJob.id);

    return (
      <div className="min-h-screen bg-[#f6f7fb]">
        {renderApplyModal()}

        <PageHero
          title={singleJob.title}
          description={singleJob.overview}
          breadcrumb={[
            { label: 'Careers', to: '/careers' },
            { label: singleJob.title },
          ]}
          aside={
            <div className="glass-dark rounded-3xl p-6 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-400">
                  Role Snapshot
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-400 text-primary-900 text-[11px] font-extrabold">
                  {singleJob.badge || 'Active'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400">Department</div>
                  <div className="font-bold text-white mt-0.5">{singleJob.department}</div>
                </div>
                <div>
                  <div className="text-slate-400">Vacancies</div>
                  <div className="font-bold text-secondary-300 mt-0.5">{singleJob.vacancies}</div>
                </div>
                <div>
                  <div className="text-slate-400">Employment Type</div>
                  <div className="font-bold text-white mt-0.5">{singleJob.type}</div>
                </div>
                <div>
                  <div className="text-slate-400">Location</div>
                  <div className="font-bold text-white mt-0.5">55+ Branches</div>
                </div>
              </div>
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openApplyModal(singleJob.title)}
              className="btn-gold !px-6 !py-3 text-sm"
            >
              <span>Apply for This Role</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link to="/careers" className="btn-outline-white !px-6 !py-3 text-sm">
              <ArrowLeft className="w-4 h-4" />
              <span>All Open Roles</span>
            </Link>
          </div>
        </PageHero>

        <section className="py-14 md:py-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Main Scope & Requirements */}
              <div className="lg:col-span-8 space-y-6">
                <div className="card p-7 sm:p-9 bg-white">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 mb-6">
                    Key Responsibilities
                  </h2>
                  <ul className="space-y-3.5">
                    {singleJob.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-secondary-600 shrink-0 mt-1" />
                        <span>{renderFormattedItem(resp)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card p-7 sm:p-9 bg-white">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500 mb-6">
                    Qualifications & Skills
                  </h2>
                  <ul className="space-y-3.5">
                    {singleJob.qualifications.map((qual, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Sticky Apply & Related Roles Sidebar */}
              <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
                <div className="card overflow-hidden bg-white shadow-soft">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <picture>
                      <source srcSet={singleJob.image} type="image/webp" />
                      <img
                        src={singleJob.fallbackImage || singleJob.image}
                        alt={singleJob.title}
                        className="w-full h-full object-cover object-top scale-[1.04]"
                      />
                    </picture>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-secondary-600">
                        {singleJob.department}
                      </span>
                      <h3 className="font-display text-xl font-extrabold text-primary-500 mt-1">
                        Ready to Apply?
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        Submit your CV online for immediate HR review across our{' '}
                        {singleJob.location.toLowerCase()}.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openApplyModal(singleJob.title)}
                      className="btn-gold w-full !py-3 text-sm"
                    >
                      <span>Apply for {singleJob.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-700">
                          Zero application or interview fees
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        <span>HR Line: {COMPANY_INFO.contact.hr}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        <span className="truncate">{COMPANY_INFO.contact.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {otherRoles.length > 0 && (
                  <div className="card p-6 bg-white space-y-4">
                    <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-400">
                      Other Open Positions
                    </h4>
                    <div className="space-y-3">
                      {otherRoles.map((role) => (
                        <Link
                          key={role.id}
                          to={`/careers/${role.id}`}
                          className="group flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-primary-50 border border-slate-200/70 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-primary-500 group-hover:text-primary-700 truncate">
                              {role.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {role.department}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
          <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Explore Our <span className="text-gradient-gold">55+ Branches Nationwide</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              See where Newark Frontiers operates across Kenya and connect with our regional teams.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openApplyModal(singleJob.title)}
                className="btn-gold !px-7 !py-3.5 text-sm"
              >
                <span>Submit Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link to="/branches" className="btn-outline-white !px-7 !py-3.5 text-sm">
                <span>View Branch Network</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ------------------------------------------------------------------
     MAIN CAREERS DIRECTORY VIEW (/careers)
     ------------------------------------------------------------------ */
  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {renderApplyModal()}

      {/* 1. Page Hero */}
      <PageHero
        title="Build Your Career With Purpose in"
        highlight="Kenya"
        description="Join a growing financial institution empowering micro, small, and medium enterprises across 55+ branches nationwide."
        breadcrumb={[{ label: 'Careers' }]}
        aside={
          <div className="glass-dark rounded-3xl p-6 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-secondary-400">
              Recruitment Overview
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                <div className="font-display text-2xl font-extrabold text-white">
                  {CAREER_OPENINGS.length}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">Active Roles</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                <div className="font-display text-2xl font-extrabold text-secondary-400">55+</div>
                <div className="text-[11px] text-slate-300 mt-0.5">Branches</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                <div className="font-display text-2xl font-extrabold text-emerald-400">KES 0</div>
                <div className="text-[11px] text-slate-300 mt-0.5">App Fees</div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Hiring across credit recovery, collections, and field operations in all four Kenyan
              corridors.
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={scrollToOpenings}
            className="btn-gold !px-6 !py-3 text-sm"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => openApplyModal('General Talent Pool / Other Role')}
            className="btn-outline-white !px-6 !py-3 text-sm"
          >
            <span>Submit General CV</span>
          </button>
        </div>
      </PageHero>

      {/* 2. Active Vacancies Section */}
      <section
        id="openings"
        ref={openingsRef}
        className="py-16 md:py-24 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="container-custom space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Current Openings
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-primary-500 tracking-tight leading-[1.1]">
                Opportunities Across Our Branch Network
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                We are expanding across 55+ branches nationwide. Review each role scope below and
                submit your application directly online.
              </p>
            </div>
            <div className="chip self-start md:self-auto font-bold text-emerald-700 !bg-emerald-50 !border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Zero recruitment or interview fees</span>
            </div>
          </div>

          {/* 3 Equal-Height Career Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {CAREER_OPENINGS.map((job) => (
              <article
                key={job.id}
                className="card card-hover overflow-hidden flex flex-col justify-between bg-white group"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <picture>
                      <source srcSet={job.image} type="image/webp" />
                      <img
                        src={job.fallbackImage || job.image}
                        alt={job.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top scale-[1.04] transition-transform duration-700 group-hover:scale-110"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/75 via-primary-900/15 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary-900 text-[11px] font-bold">
                        {job.department}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-400 text-primary-900 text-[10px] font-extrabold uppercase tracking-wide">
                        {job.vacancies}
                      </span>
                    </div>
                  </div>

                  {/* Role Summary */}
                  <div className="p-6 space-y-4">
                    <div>
                      <Link
                        to={`/careers/${job.id}`}
                        className="font-display text-xl font-extrabold text-primary-500 hover:text-secondary-600 transition-colors block"
                      >
                        {job.title}
                      </Link>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-secondary-600" />
                          <span>{job.type}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-secondary-600" />
                          <span>55+ Branches</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {job.overview}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5">
                      {job.qualifications.slice(0, 2).map((q) => (
                        <div key={q} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openApplyModal(job.title)}
                    className="btn-primary flex-1 !py-2.5 !px-4 text-xs font-bold"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    to={`/careers/${job.id}`}
                    className="btn-ghost !py-2.5 !px-4 text-xs font-bold shrink-0"
                  >
                    <span>Role Details</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* General Talent Pool Strip */}
          <div className="card p-6 sm:p-7 bg-slate-50/80 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="icon-tile-light">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-primary-500">
                  Looking for another department or branch role?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Submit a general CV to our talent pool for upcoming openings in credit,
                  operations, and regional leadership.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openApplyModal('General Talent Pool / Other Role')}
              className="btn-ghost !py-2.5 !px-5 text-xs font-bold shrink-0 self-start sm:self-auto"
            >
              <span>Join Talent Pool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Why Work With Us + Hiring Process */}
      <section className="py-16 md:py-24 bg-[#f6f7fb]">
        <div className="container-custom space-y-16">
          {/* Why Newark */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Life at Newark Frontiers
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500">
                Why Build Your Career With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_NEWARK_CAREERS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="card card-hover p-7 flex flex-col justify-between bg-white"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-primary-500 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3-Step Hiring Process & HR Advisory */}
          <div className="card p-7 sm:p-10 bg-white border border-slate-200/80 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  How We Hire
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                  Simple, Transparent Recruitment
                </h3>
              </div>
              <div className="text-xs text-slate-600 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${COMPANY_INFO.contact.hr.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-bold text-primary-600 hover:text-secondary-600"
                >
                  <Phone className="w-3.5 h-3.5 text-secondary-600" />
                  <span>HR: {COMPANY_INFO.contact.hr}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-primary-600"
                >
                  <Mail className="w-3.5 h-3.5 text-secondary-600" />
                  <span>{COMPANY_INFO.contact.email}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HIRING_STEPS.map((st) => (
                <div key={st.step} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70">
                  <span className="inline-block font-display text-sm font-extrabold text-secondary-600 mb-2">
                    Step {st.step}
                  </span>
                  <h4 className="font-display text-base font-extrabold text-primary-500 mb-1.5">
                    {st.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom High-Conversion CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Grow With{' '}
            <span className="text-gradient-gold">Newark Frontiers?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Submit your CV online in minutes and join a team empowering Kenyan entrepreneurs across{' '}
            55+ branches.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openApplyModal(CAREER_OPENINGS[0].title)}
              className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Apply Online Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/branches"
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Explore 55+ Branches</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
