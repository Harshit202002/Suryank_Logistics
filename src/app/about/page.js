import Link from 'next/link';
import Container from '@/components/ui/Container';
import LazyImage from '@/components/ui/LazyImage';
import RunningNumber from '@/components/ui/RunningNumber';
import FoundationalValues from '@/components/sections/FoundationalValues';
import { siteConfig, warehouses, headquarter } from '@/data/site';

export const metadata = {
  title: 'About Us | Suryank Logistic - Pan-India Road Freight & Warehouses',
  description:
    'Learn about Suryank Logistic, founded by Gautam Choudhary in Kolkata. 7 years of experience moving commercial shipments across 3+ Indian States and 4+ city godowns.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | Suryank Logistic - Pan-India Road Freight & Warehouses',
    description:
      'Learn about Suryank Logistic, founded by Gautam Choudhary in Kolkata. 7 years of experience moving commercial shipments across 3+ Indian States and 4+ city godowns.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* --- Page Hero Banner --- */}
      <section className="relative min-h-[460px] sm:min-h-[520px] flex items-end overflow-hidden pb-16 sm:pb-20 pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-trucks.jpg')" }}
          role="img"
          aria-label="Commercial truck fleet at logistics depot"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-[#0F172A]/40 z-[1]"
        />

        <Container className="relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                ABOUT SURYANK LOGISTIC
              </span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Pioneering Dependable Pan-India Road Freight &amp; Warehousing
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Connecting factories, suppliers, distributors, and city markets directly from warehouse to warehouse exclusively through dedicated truck fleets.
            </p>
          </div>
        </Container>
      </section>

      {/* --- Executive Profile & Company Story --- */}
      <section className="py-20 lg:py-28 border-b border-slate-100">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Leadership Card & Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-2xl">
                <div className="aspect-[4/5] relative">
                  <LazyImage
                    src="/images/gautam-choudhary.jpg"
                    alt={`${siteConfig.contact.proprietor} - Founder & Proprietor, Suryank Logistic`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent z-10 pointer-events-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white z-20">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                      Founder &amp; Proprietor
                    </p>
                    <h3 className="font-sans text-2xl font-bold leading-tight mt-1">
                      {siteConfig.contact.proprietor}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Headquartered at Kolkata · Operations Desk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Vision & Operational Standard */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  OUR VISION &amp; COMMITMENT
                </span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight tracking-tight">
                Built on On-Ground Reliability &amp; Direct Accountability
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Delivering an annual freight turnover of <strong className="text-[#0F172A]"><RunningNumber value="₹3 Crores" /></strong> with <strong className="text-[#0F172A]"><RunningNumber value="7" /> years of experience</strong>, Suryank Logistic was founded to solve the core challenges Indian manufacturers, vendors, and businesses face in freight movement: erratic transit schedules, damaged consignments, and lack of direct communication.
                </p>
                <p>
                  Operating from our primary commercial headquarters in Kolkata and regional staging hubs in Vapi, Ankleshwar, and Surat, we manage end-to-end transportation of industrial raw materials, finished consumer goods, parcels, and heavy consignments exclusively by road.
                </p>
                <p>
                  Every vehicle in our linehaul operations is pre-verified, GPS-monitored, and managed through dedicated city godowns to ensure zero transit loss and on-time warehouse delivery.
                </p>
              </div>

              {/* Compliance & Registration Pill */}
              <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-slate-400 font-semibold uppercase">
                    Annual Turnover
                  </p>
                  <p className="font-mono text-sm font-bold text-[#0F172A]">
                    <RunningNumber value="₹3 Crores" />
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 font-semibold uppercase">
                    Registered GSTIN
                  </p>
                  <p className="font-mono text-sm font-bold text-[#0F172A]">
                    {siteConfig.contact.gstin}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400 font-semibold uppercase">
                    Primary Office
                  </p>
                  <p className="text-xs font-medium text-slate-700">
                    Armenian Street, Kolkata - 700001
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-5 py-2 text-xs font-bold text-white hover:bg-black transition-colors"
                >
                  <span>Contact Office</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* --- Foundational Values Grid --- */}
      <FoundationalValues />

      {/* --- On-Ground Strategic Network --- */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-100">
        <Container className="max-w-6xl">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                ON-GROUND INFRASTRUCTURE
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Four Strategic Regional Pillars
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Our core dispatch desks are situated in India’s most critical commercial corridors to ensure seamless linehaul transit.
            </p>
          </div>

          {/* Featured Kolkata Headquarter Card */}
          <div className="mb-8 rounded-2xl bg-[#0F172A] text-white p-6 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#E5252A] text-white tracking-wider">
                {headquarter.badge}
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white mt-2">
                {headquarter.city}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {headquarter.address}
              </p>
            </div>
            <div className="sm:text-right text-xs text-slate-300 space-y-1 flex-shrink-0">
              <p>
                <strong className="text-white">{headquarter.role}:</strong> {headquarter.contactPerson}
              </p>
              <p>
                <strong className="text-white">Phone:</strong>{' '}
                <a href={`tel:${headquarter.rawPhones[0]}`} className="text-white font-bold hover:underline">
                  {headquarter.phones[0]}
                </a>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {warehouses.map((w) => (
              <div
                key={w.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-[11px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                  {w.badge}
                </span>
                <h3 className="font-sans text-xl font-bold text-[#0F172A] mt-2">
                  {w.city}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{w.hubName}</p>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                  <p><strong>Contact:</strong> {w.contactPerson}</p>
                  <p><strong>Phone:</strong> {w.phones[0]}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Row */}
          <div className="mt-14 p-8 rounded-3xl bg-[#0F172A] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-sans text-xl font-bold">
                Looking for dependable freight transport?
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Reach our Kolkata operations desk for customized route planning and quotes.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#0F172A] px-7 py-3 text-sm font-bold hover:bg-slate-100 transition-all shadow-md flex-shrink-0"
            >
              Get a Quote ↗
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}

