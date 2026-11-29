import Container from '@/components/ui/Container';
import RunningNumber from '@/components/ui/RunningNumber';
import { testimonials } from '@/data/site';

function formatMetricWithRunningNumber(metricStr) {
  if (!metricStr) return null;
  // Match leading number (possibly with commas and + sign)
  const match = metricStr.match(/^([\d,]+\+?)(.*)$/);
  if (!match) return metricStr;
  return (
    <>
      <RunningNumber value={match[1]} />
      {match[2]}
    </>
  );
}

function StarIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PinIcon({ className = 'w-3.5 h-3.5 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ShieldIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function TruckIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}

function WarehouseIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <Container className="max-w-6xl">
        {/* --- Section Header --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                CLIENT TESTIMONIALS
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">
              Verified B2B Partnerships
            </p>
          </div>
          <div className="md:max-w-xl text-left md:text-right">
            <h2
              id="testimonials-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#0F172A] leading-[1.2] tracking-tight"
            >
              Trusted by Leading Manufacturers &amp; Commercial Vendors
            </h2>
          </div>
        </div>

        {/* --- 3-Card High-Contrast Testimonial Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              data-scroll="fade-up"
              data-delay={String((i + 1) * 120)}
              className="flex flex-col justify-between rounded-3xl bg-slate-50 border border-slate-200/90 p-7 lg:p-8 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Top: 5 Stars in Brand Red + Metric Badge */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-200/80 text-[#0F172A]">
                    {t.badge}
                  </span>
                </div>

                {/* Performance Metric Pill with Running Number */}
                <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{formatMetricWithRunningNumber(t.metric)}</span>
                </div>

                {/* Quote Body */}
                <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-slate-700 font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author & Route Footnote */}
              <div className="mt-8 pt-6 border-t border-slate-200/80">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {t.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[#0F172A] leading-tight">
                      {t.author}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-tight">
                      {t.role}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 leading-tight">
                      {t.company}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                  <PinIcon className="w-3.5 h-3.5 text-[#E5252A] flex-shrink-0" />
                  <span>Transit Lane: {t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- Bottom Trust Credentials Strip with Professional Vector Icons --- */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-[#0F172A] text-sm sm:text-base">
              4.9 / 5.0 Average Rating
            </span>
            <span className="text-slate-400">·</span>
            <span>Based on <RunningNumber value="500+" /> Commercial Dispatches Across India</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <ShieldIcon className="w-4 h-4 text-[#E5252A]" />
              GSTIN Verified Carrier
            </span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1.5">
              <TruckIcon className="w-4 h-4 text-[#E5252A]" />
              Dedicated Container Fleet
            </span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1.5">
              <WarehouseIcon className="w-4 h-4 text-[#E5252A]" />
              <RunningNumber value="100+" /> City Godowns
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
