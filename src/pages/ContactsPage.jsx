import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageCircle,
  Users,
  Clock,
  MapPin,
  ChevronDown,
  CheckCircle2,
  Send,
  ArrowRight,
  ExternalLink,
  Navigation,
  ShieldAlert,
  Building2,
} from 'lucide-react';
import { COMPANY_INFO, FAQS } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const CONTACT_CHANNELS = [
  {
    title: 'Customer Hotline',
    value: COMPANY_INFO.contact.phone,
    subtitle: 'Speak directly with customer care',
    actionLabel: 'Call Hotline',
    icon: Phone,
    iconStyle: 'bg-primary-50 text-primary-600',
    href: 'tel:+254780193133',
  },
  {
    title: 'WhatsApp Desk',
    value: COMPANY_INFO.contact.whatsapp,
    subtitle: 'Fast chat & loan application help',
    actionLabel: 'Start Chat',
    icon: MessageCircle,
    iconStyle: 'bg-emerald-50 text-emerald-600',
    href: `https://wa.me/${COMPANY_INFO.contact.whatsappClean}`,
  },
  {
    title: 'Email Inquiries',
    value: COMPANY_INFO.contact.email,
    subtitle: 'Send inquiries or loan documents',
    actionLabel: 'Send Email',
    icon: Mail,
    iconStyle: 'bg-sky-50 text-sky-600',
    href: `mailto:${COMPANY_INFO.contact.email}`,
  },
  {
    title: 'HR Department',
    value: COMPANY_INFO.contact.hr,
    subtitle: 'Careers & recruitment inquiries',
    actionLabel: 'Call HR Desk',
    icon: Users,
    iconStyle: 'bg-secondary-50 text-secondary-700',
    href: 'tel:+254736638456',
  },
];

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const formSectionRef = useRef(null);
  const mapSectionRef = useRef(null);

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToMap = () => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch('https://training.newarkfrontierstech.co.ke/tmsapp/applications/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        }),
      }).catch(() => null);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="We’re Always Here to"
        highlight="Assist You"
        description="Whether you have questions about loan products, want to locate a branch, or need business guidance, our team is ready to help."
        breadcrumb={[{ label: 'Contacts' }]}
        aside={
          <div className="glass-dark rounded-3xl p-6 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-400">
                Support Hours
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Mon–Sat Open</span>
              </span>
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Mon – Fri</span>
                <span className="font-semibold text-white">8:00 AM – 5:30 PM</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Saturday</span>
                <span className="font-semibold text-white">8:00 AM – 12:30 PM</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-400">Sunday</span>
                <span className="font-semibold text-slate-400">Closed</span>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-400">Customer Hotline</span>
              <a
                href="tel:+254780193133"
                className="font-bold text-secondary-400 hover:text-secondary-300"
              >
                {COMPANY_INFO.contact.hotline}
              </a>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={scrollToForm}
            className="btn-gold !px-6 !py-3 text-sm"
          >
            <span>Send an Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`https://wa.me/${COMPANY_INFO.contact.whatsappClean}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-white !px-6 !py-3 text-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </PageHero>

      {/* 2. Direct Channels & Balanced Inquiry Workspace */}
      <section className="py-14 md:py-20">
        <div className="container-custom space-y-10">
          {/* 4 Balanced Channel Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CHANNELS.map((item) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="card card-hover p-6 flex flex-col justify-between group bg-white"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${item.iconStyle} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="font-display font-extrabold text-slate-900 text-base">
                      {item.title}
                    </h2>
                    <p className="text-primary-600 font-bold text-xs sm:text-sm mt-1 break-words">
                      {item.value}
                    </p>
                    <p className="text-slate-500 text-xs mt-1">{item.subtitle}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600 group-hover:text-secondary-600 transition-colors">
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Equal-Height Inquiry Form & Office / WhistleBlow! Stack */}
          <div
            id="contact-form"
            ref={formSectionRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch scroll-mt-24"
          >
            {/* Left: Inquiry Form */}
            <div className="lg:col-span-7 flex">
              <div className="card p-7 sm:p-10 w-full flex flex-col justify-between bg-white border border-slate-200/80 shadow-soft">
                <div>
                  <div className="mb-7">
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                      Get In Touch
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                      Send Us an Inquiry
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                      Fill in your details below and our support desk will follow up promptly.
                    </p>
                  </div>

                  {sent ? (
                    <div className="py-12 text-center space-y-4 animate-fade-in">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <h3 className="font-display text-2xl font-extrabold text-slate-900">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-sm text-slate-600 max-w-md mx-auto">
                        Thank you for reaching out to Newark Frontiers. Our customer care desk will
                        contact you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setFormData({
                            firstName: '',
                            lastName: '',
                            email: '',
                            phone: '',
                            service: '',
                            message: '',
                          });
                        }}
                        className="btn-primary text-sm !px-6 !py-3"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-first-name" className="field-label">
                            First Name *
                          </label>
                          <input
                            id="contact-first-name"
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({ ...formData, firstName: e.target.value })
                            }
                            placeholder="e.g. Margaret"
                            className="field"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-last-name" className="field-label">
                            Last Name *
                          </label>
                          <input
                            id="contact-last-name"
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({ ...formData, lastName: e.target.value })
                            }
                            placeholder="e.g. Wanjiru"
                            className="field"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-email" className="field-label">
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@email.com"
                            className="field"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-phone" className="field-label">
                            Phone Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+254 7XX XXX XXX"
                            className="field"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-service" className="field-label">
                          Topic / Service of Interest
                        </label>
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="field bg-white"
                        >
                          <option value="">Select a topic</option>
                          <option value="business-loans">
                            Business Loans (Imarisha, Dumisha, Stawika)
                          </option>
                          <option value="job-openings">Job Openings & Careers</option>
                          <option value="whistle-blow">WhistleBlow Integrity</option>
                          <option value="report-employee">Report an Issue</option>
                          <option value="general-inquiry">General Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="field-label">
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell us about your business or how we can help..."
                          className="field"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={sending}
                        className="btn-primary w-full !py-3.5 text-sm font-bold"
                      >
                        <Send className="w-4 h-4" />
                        <span>{sending ? 'Sending Message...' : 'Send Inquiry Message'}</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Balanced Office, Branches & WhistleBlow Stack */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {/* Main Head Office Card */}
              <div className="card p-6 sm:p-7 bg-white border border-slate-200/80 shadow-soft space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary-500 text-secondary-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-primary-500">
                      Main Head Office
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                      Newark Towers, Kwa Nyasi Rd, Along Dagoretti Rd, Karen-end, Nairobi
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-secondary-600 flex-shrink-0" />
                    <span>{COMPANY_INFO.contact.hours.weekdays}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-secondary-600 flex-shrink-0" />
                    <span>{COMPANY_INFO.contact.hours.saturday}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={scrollToMap}
                    className="btn-primary !py-2 !px-4 text-xs font-bold"
                  >
                    <MapPin className="w-3.5 h-3.5 text-secondary-400" />
                    <span>View HQ Map</span>
                  </button>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Newark+Towers,+Kwa+Nyasi+Rd,+Karen,+Nairobi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !py-2 !px-4 text-xs font-bold"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 55+ Branches Quick Redirect Card */}
              <Link
                to="/branches"
                className="card card-hover p-6 bg-white border border-slate-200/80 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-secondary-50 text-secondary-700 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-primary-500 text-sm sm:text-base">
                      Looking for a Local Branch?
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      Explore 55+ regional offices across Kenya
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>

              {/* WhistleBlow! Confidential Line */}
              <div className="rounded-3xl p-6 sm:p-7 bg-mesh-navy text-white relative overflow-hidden shadow-soft border border-rose-500/25">
                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-300">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Confidential Integrity Desk</span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    WhistleBlow! Hotline
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    Report ethical concerns, misconduct, or urgent matters confidentially 24/7.
                  </p>
                  <a
                    href="tel:+254101964862"
                    className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-2xl p-3.5 border border-white/15 transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-extrabold text-white group-hover:text-secondary-300 transition-colors">
                        {COMPANY_INFO.contact.whistleblowHotline}
                      </div>
                      <div className="text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                        24/7 Dedicated Line
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-rose-300 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two-Column Balanced FAQ Section */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-200/80">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro & Direct Support Box */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  Support & Answers
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-primary-500 leading-tight">
                  Frequently Asked Questions
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Quick answers on turnaround times, documentation requirements, CRB checks, and
                  flexible repayment options.
                </p>
              </div>

              <div className="card p-6 bg-slate-50/80 border border-slate-200/80 space-y-4">
                <h3 className="font-display font-extrabold text-primary-500 text-base">
                  Still have a specific question?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our relationship officers can walk you through eligibility for Imarisha, Dumisha,
                  or Stawika loans in minutes.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="tel:+254780193133"
                    className="btn-primary !py-2 !px-4 text-xs font-bold"
                  >
                    <Phone className="w-3.5 h-3.5 text-secondary-400" />
                    <span>Call {COMPANY_INFO.contact.hotline}</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contact.whatsappClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !py-2 !px-4 text-xs font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="lg:col-span-7 space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`card overflow-hidden transition-all duration-200 ${
                      isOpen ? 'border-primary-200 shadow-soft' : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-primary-500 hover:text-primary-700"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-secondary-600 flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-primary-600' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-fade-in">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Architectural Head Office Map Split */}
      <section id="hq-map" ref={mapSectionRef} className="py-16 md:py-20 scroll-mt-24">
        <div className="container-custom">
          <div className="card overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white shadow-lift border border-slate-200/80">
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  Headquarters
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                  Visit Newark Towers, Karen
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {COMPANY_INFO.contact.postalAddress}
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                    <span>{COMPANY_INFO.contact.hours.weekdays}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                    <span>{COMPANY_INFO.contact.hours.saturday}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                    <span>{COMPANY_INFO.contact.phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Newark+Towers,+Kwa+Nyasi+Rd,+Karen,+Nairobi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2.5 !px-5 text-xs font-bold"
                >
                  <Navigation className="w-3.5 h-3.5 text-secondary-400" />
                  <span>Open in Google Maps</span>
                </a>
                <Link
                  to="/branches"
                  className="btn-ghost !py-2.5 !px-4 text-xs font-bold"
                >
                  <span>All 55+ Branches</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[340px] lg:min-h-[420px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200/80">
              <iframe
                title="Newark Towers Karen Map"
                src="https://maps.google.com/maps?q=Newark+Towers,+Kwa+Nyasi+Rd,+Karen,+Nairobi&t=&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="border-0 w-full h-full min-h-[340px] lg:min-h-[420px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom High-Conversion CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Take Your Business to the{' '}
            <span className="text-gradient-gold">Next Level?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Apply online in minutes or visit one of our 55+ branches across Kenya for in-person
            support.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products/imarisha" className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto">
              <span>Apply for a Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/branches"
              className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto"
            >
              <span>Find Nearest Branch</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
