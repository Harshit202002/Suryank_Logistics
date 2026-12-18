'use client';

import Container from '@/components/ui/Container';
import LazyImage from '@/components/ui/LazyImage';
import { warehouses, headquarter, siteConfig } from '@/data/site';

export default function WarehouseNetwork() {
  return (
    <section
      id="warehouses"
      aria-labelledby="warehouses-heading"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <Container className="max-w-6xl">
        {/* Top Header matching reference layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                OUR GODOWN NETWORK
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">
              Strategic Regional Hubs
            </p>
          </div>
          <div className="md:max-w-xl text-left md:text-right">
            <h2
              id="warehouses-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F172A] leading-[1.18] tracking-tight"
            >
              Key Warehouses &amp; Regional Logistics Hubs
            </h2>
          </div>
        </div>

        {/* Featured Central Headquarter Card (Founder & Proprietor) */}
        <div
          data-scroll="fade-up"
          className="mb-8 rounded-[28px] bg-[#0F172A] text-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-900/15 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10 pointer-events-none"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="h-16 w-16 rounded-2xl overflow-hidden bg-white border border-white/20 flex-shrink-0 shadow-md relative">
                <LazyImage
                  src="/images/gautam-choudhary.jpg"
                  alt={`${headquarter.contactPerson} - ${headquarter.role}`}
                  fill
                  sizes="64px"
                  wrapperClassName="w-full h-full"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E5252A] text-white">
                    {headquarter.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {headquarter.tag}
                  </span>
                </div>
                <h3 className="font-sans text-2xl sm:text-[26px] font-bold text-white leading-tight">
                  {headquarter.city}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 font-medium">
                  <strong className="text-white">{headquarter.contactPerson}</strong> · {headquarter.role}
                </p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#E5252A] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{headquarter.address}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-3.5 flex-shrink-0">
              <div className="lg:text-right">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Founder Direct Desk
                </p>
                <a
                  href={`tel:${headquarter.rawPhones[0]}`}
                  className="text-lg sm:text-xl font-extrabold text-white hover:text-slate-200 transition-colors"
                >
                  {headquarter.phones[0]}
                </a>
              </div>
              <a
                href={`tel:${headquarter.rawPhones[0]}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0F172A] hover:bg-slate-100 px-6 py-3 text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
              >
                <span>Call Headquarter</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 Cards Grid matching 4-column reference layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {warehouses.map((hub, i) => {
            const isFeatured = hub.featured;

            return (
              <div
                key={hub.id}
                data-scroll="fade-up"
                data-delay={String((i + 1) * 100)}
                className={`flex flex-col justify-between rounded-[26px] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? 'bg-[#0F172A] text-white shadow-xl shadow-slate-900/20 relative overflow-hidden'
                    : 'bg-slate-50 border border-slate-200/90 text-[#0F172A] hover:bg-white hover:shadow-lg hover:border-slate-300'
                }`}
              >
                {/* Background decorative watermark for featured card */}
                {isFeatured && (
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -bottom-8 w-36 h-36 opacity-10 pointer-events-none"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                  </div>
                )}

                {/* Top: Icon + Badge */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isFeatured
                          ? 'bg-white/15 text-white backdrop-blur-sm'
                          : 'bg-white text-[#0F172A] border border-slate-200/80 shadow-sm'
                      }`}
                    >
                      {hub.id === 'kolkata' ? (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                      ) : hub.id === 'vapi' ? (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                        </svg>
                      ) : hub.id === 'ankleshwar' ? (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 5h12v11H2zM14 9h4.5l3.5 3.5V16h-8" />
                          <circle cx="6" cy="18" r="2.5" />
                          <circle cx="17.5" cy="18" r="2.5" />
                        </svg>
                      ) : (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        </svg>
                      )}
                    </div>

                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200/70 text-slate-700'
                      }`}
                    >
                      {hub.badge}
                    </span>
                  </div>

                  {/* Hub City & Name */}
                  <h3
                    className={`font-sans text-xl font-bold leading-tight ${
                      isFeatured ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {hub.city}
                  </h3>
                  <p
                    className={`text-xs mt-1 font-medium ${
                      isFeatured ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {hub.hubName}
                  </p>
                  <p
                    className={`text-[11px] font-mono mt-0.5 ${
                      isFeatured ? 'text-slate-400' : 'text-slate-400'
                    }`}
                  >
                    {hub.tag}
                  </p>

                  {/* Contact Person Details */}
                  <div
                    className={`mt-6 pt-5 border-t ${
                      isFeatured ? 'border-white/15' : 'border-slate-200/80'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 ${
                          isFeatured ? 'text-slate-400' : 'text-slate-500'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span
                        className={`text-xs font-semibold ${
                          isFeatured ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        {hub.contactPerson}
                      </span>
                    </div>

                    {/* Phones */}
                    <div className="space-y-1 mt-2">
                      {hub.phones.map((phone, idx) => (
                        <a
                          key={phone}
                          href={`tel:${hub.rawPhones[idx]}`}
                          className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                            isFeatured
                              ? 'text-white hover:text-slate-200'
                              : 'text-[#0F172A] hover:text-black'
                          }`}
                        >
                          <svg className={`w-3.5 h-3.5 ${isFeatured ? 'text-[#E5252A]' : 'text-[#E5252A]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span>{phone}</span>
                        </a>
                      ))}
                    </div>

                    {/* Address */}
                    <div className="mt-4 flex items-start gap-1.5">
                      <svg
                        className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                          isFeatured ? 'text-slate-400' : 'text-slate-400'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p
                        className={`text-[11px] leading-relaxed ${
                          isFeatured ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {hub.address}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Call Quick Action */}
                <div className="mt-6 pt-4">
                  <a
                    href={`tel:${hub.rawPhones[0]}`}
                    className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 px-4 text-xs font-bold transition-all ${
                      isFeatured
                        ? 'bg-white text-[#0F172A] hover:bg-slate-100 shadow-md'
                        : 'bg-white text-[#0F172A] border border-slate-200/90 hover:bg-slate-100 shadow-sm'
                    }`}
                  >
                    <span>Call {hub.city} Desk</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Bar: Action Button matching 'VIEW ALL SERVICES' in reference */}
        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-slate-200">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] hover:bg-black text-white px-8 py-4 text-sm font-bold shadow-lg shadow-slate-900/15 transition-all active:scale-95"
          >
            <span>Book Warehouse &amp; Freight Dispatch</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
              ↗
            </span>
          </a>

          <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
            <span>Central Kolkata Desk:</span>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 font-bold text-[#0F172A] hover:underline"
            >
              <svg className="w-3.5 h-3.5 text-[#E5252A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

