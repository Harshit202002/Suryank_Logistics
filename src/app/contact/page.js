'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import { siteConfig, warehouses } from '@/data/site';

function PhoneIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function MailIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

function LocationIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function UserIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

function DocumentIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.587 1.961.954 2.801.955l.005-.001c3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.767-5.768-5.767zm7.659 5.767c-.002 4.227-3.441 7.665-7.668 7.665-1.309 0-2.589-.344-3.712-.997l-4.116 1.08 1.099-4.013c-.722-1.168-1.103-2.522-1.101-3.916.002-4.226 3.441-7.664 7.668-7.664 4.226.001 7.664 3.44 7.666 7.665z" />
    </svg>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* --- Clean Atmospheric Hero Banner --- */}
      <section className="relative min-h-[420px] sm:min-h-[460px] flex items-end overflow-hidden pb-16 sm:pb-20 pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/why-choose-us.jpg')" }}
          role="img"
          aria-label="Logistics terminal operations"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/45 z-[1]"
        />

        <Container className="relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                CONTACT US
              </span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Get in Touch with Our Operations Team
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Direct linehaul dispatch and warehouse staging across India. Reach out to our central desk in Kolkata or our regional coordinators.
            </p>
          </div>
        </Container>
      </section>

      {/* --- Simple & Professional Contact Section --- */}
      <section className="py-20 lg:py-28 border-b border-slate-100">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Simple, Professional Contact Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-lg shadow-slate-100">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  SEND A MESSAGE
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight">
                Direct Shipment &amp; Freight Inquiry
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 mb-8">
                Send your requirements below. Our dispatch coordinator will contact you promptly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#0F172A] text-white flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-sans text-xl font-bold text-[#0F172A]">
                    Message Sent Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name || 'Valued Client'}</strong>. Our operations desk will review your inquiry and contact you at <strong>{formData.phone || siteConfig.contact.phoneDisplay}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 inline-flex items-center text-xs font-bold text-[#0F172A] underline hover:text-black"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0F172A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your Company Name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0F172A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0F172A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0F172A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Message / Cargo Requirements *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Please share pickup city, destination city, cargo type, or any questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#0F172A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0F172A] hover:bg-black text-white font-bold py-3.5 text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <span>→</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: Clean Corporate Headquarters Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#0F172A] text-white p-8 sm:p-10 shadow-xl">
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                    CENTRAL HEADQUARTERS
                  </span>
                </div>
                <h3 className="font-sans text-2xl font-bold">
                  Kolkata Headquarter
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Managing executive operations, pan-India truck scheduling, and vendor relationships.
                </p>

                <div className="mt-8 pt-6 border-t border-white/15 space-y-5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <UserIcon className="w-5 h-5 text-[#E5252A] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-xs">Founder &amp; Proprietor:</p>
                      <p className="font-bold text-white text-sm">{siteConfig.contact.proprietor}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneIcon className="w-5 h-5 text-[#E5252A] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-xs">Direct Calling / WhatsApp:</p>
                      <a href={`tel:${siteConfig.contact.phone}`} className="font-bold text-white hover:underline text-sm">
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MailIcon className="w-5 h-5 text-[#E5252A] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-xs">Official Email:</p>
                      <a href={`mailto:${siteConfig.contact.email}`} className="font-bold text-white hover:underline text-sm">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <LocationIcon className="w-5 h-5 text-[#E5252A] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-xs">Office Address:</p>
                      <p className="text-slate-200 leading-relaxed">{siteConfig.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DocumentIcon className="w-5 h-5 text-[#E5252A] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-400 text-xs">GSTIN Identification:</p>
                      <p className="font-mono font-bold text-white">{siteConfig.contact.gstin}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <a
                    href={`https://wa.me/91${siteConfig.contact.phone.replace(/[^0-9]/g, '').slice(-10)}?text=Hello%20Suryank%20Logistic,%20I%20have%20a%20shipment%20inquiry`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 text-xs shadow-md transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* --- Strategic Regional Warehouses Directory --- */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-100">
        <Container className="max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  REGIONAL WAREHOUSE HUBS
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">
                Direct On-Ground Contacts
              </p>
            </div>
            <div className="md:max-w-xl text-left md:text-right">
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight tracking-tight">
                Our Strategic Warehouses &amp; Coordinators
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {warehouses.map((w) => {
              const isHq = w.featured;

              return (
                <div
                  key={w.id}
                  className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    isHq
                      ? 'bg-[#0F172A] text-white shadow-xl shadow-slate-900/15'
                      : 'bg-white border border-slate-200/90 text-[#0F172A] shadow-sm hover:shadow-lg'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${
                          isHq ? 'bg-white/15 text-white' : 'bg-slate-100 text-[#0F172A]'
                        }`}
                      >
                        {w.badge}
                      </span>
                    </div>

                    <h3
                      className={`font-sans text-2xl font-bold leading-tight ${
                        isHq ? 'text-white' : 'text-[#0F172A]'
                      }`}
                    >
                      {w.city}
                    </h3>
                    <p
                      className={`text-xs mt-0.5 font-medium ${
                        isHq ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {w.hubName}
                    </p>

                    <div
                      className={`mt-6 pt-5 border-t space-y-3.5 text-xs ${
                        isHq ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <UserIcon className="w-4 h-4 text-[#E5252A] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className={`text-[11px] font-mono uppercase ${isHq ? 'text-slate-400' : 'text-slate-400'}`}>
                            Coordinator:
                          </p>
                          <p className={`font-bold text-sm mt-0.5 ${isHq ? 'text-white' : 'text-[#0F172A]'}`}>
                            {w.contactPerson}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <PhoneIcon className="w-4 h-4 text-[#E5252A] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className={`text-[11px] font-mono uppercase ${isHq ? 'text-slate-400' : 'text-slate-400'}`}>
                            Phone:
                          </p>
                          <div className="space-y-1 mt-0.5">
                            {w.phones.map((phone, idx) => (
                              <a
                                key={phone}
                                href={`tel:${w.rawPhones[idx]}`}
                                className={`block font-bold hover:underline ${
                                  isHq ? 'text-white' : 'text-[#0F172A]'
                                }`}
                              >
                                {phone}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <LocationIcon className="w-4 h-4 text-[#E5252A] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className={`text-[11px] font-mono uppercase ${isHq ? 'text-slate-400' : 'text-slate-400'}`}>
                            Address:
                          </p>
                          <p
                            className={`text-[11px] leading-relaxed mt-0.5 ${
                              isHq ? 'text-slate-300' : 'text-slate-600'
                            }`}
                          >
                            {w.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4">
                    <a
                      href={`tel:${w.rawPhones[0]}`}
                      className={`w-full inline-flex items-center justify-center rounded-full py-2.5 px-4 text-xs font-bold transition-all ${
                        isHq
                          ? 'bg-white text-[#0F172A] hover:bg-slate-100 shadow-sm'
                          : 'bg-[#0F172A] text-white hover:bg-black shadow-sm'
                      }`}
                    >
                      Call {w.city} Coordinator →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
