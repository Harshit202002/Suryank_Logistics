'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import { faqs, siteConfig } from '@/data/site';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28 bg-slate-50 border-t border-slate-100">
      <Container className="max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Direct Contact Desk */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                FREQUENTLY ASKED QUESTIONS
              </span>
            </div>

            <h2
              id="faq-title"
              className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0F172A] tracking-tight leading-[1.2]"
            >
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Find transparent answers regarding our Pan-India road transport routes, container truck placements, godown staging facilities, and billing compliance.
            </p>

            {/* Direct Dispatch Desk Box */}
            <div className="mt-8 p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Direct Coordination Desk
                  </p>
                  <h3 className="font-sans text-base font-bold text-[#0F172A]">
                    Have a specific route inquiry?
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect directly with our central dispatch desk in Kolkata for route freight estimates, immediate vehicle staging, or custom bulk contracts.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F172A] hover:bg-black text-white px-5 py-3 text-xs font-bold transition-all shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call {siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href="https://wa.me/917980003606?text=Hello%20Suryank%20Logistic%2C%20I%20have%20an%20inquiry%20regarding%20freight%20shipping."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 px-5 py-2.5 text-xs font-bold transition-all"
                >
                  <span>Chat on WhatsApp →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.id}
                  data-scroll="fade-up"
                  data-delay={String(Math.min((index + 1) * 60, 300))}
                  className={`rounded-2xl transition-all duration-200 border ${
                    isOpen
                      ? 'bg-white border-slate-300 shadow-md ring-1 ring-slate-900/5'
                      : 'bg-white/80 hover:bg-white border-slate-200/90 shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A] rounded-2xl"
                  >
                    <span className="font-sans text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'bg-[#0F172A] text-white rotate-180'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100/80 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

