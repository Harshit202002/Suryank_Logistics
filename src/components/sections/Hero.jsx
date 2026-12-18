import Container from '@/components/ui/Container';
import LazyImage from '@/components/ui/LazyImage';
import RunningNumber from '@/components/ui/RunningNumber';
import { siteConfig } from '@/data/site';

const statsData = [
  { value: '₹3 Cr.', label: 'Annual Freight Turnover' },
  { value: '7 Yrs', label: 'Years of Experience' },
  { value: '4+', label: 'City Godowns & Hubs' },
  { value: '3+', label: 'States Connected' },
];

export default function Hero() {
  return (
    <div className="bg-white">
      {/* --- Atmospheric Full-Bleed Hero Section --- */}
      <section
        aria-labelledby="hero-title"
        className="relative min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] flex items-end overflow-hidden"
      >
        {/* Background Commercial Photography */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-trucks.jpg')" }}
          role="img"
          aria-label="Commercial transport fleet at modern logistics depot"
        />

        {/* Cinematic Dark Gradient Overlay matching reference design */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/35 z-[1]"
        />

        {/* Hero Bottom Content Grid */}
        <Container className="relative z-10 w-full pb-16 sm:pb-20 lg:pb-24 pt-36">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* Left: Bold White Headline */}
            <div className="lg:col-span-7">
              <h1
                id="hero-title"
                className="font-sans text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] font-bold tracking-tight text-white leading-[1.12]"
              >
                Freight Solutions
                <br />
                With On-Time
                <br />
                Deliveries
              </h1>
            </div>

            {/* Right: Subtitle & Solid White 'Get a Quote' Button */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-slate-200 font-normal max-w-md">
                Suryank Logistic offers a full range of domestic road freight services to optimize your supply chain, ensuring reliable, cost-effective, and on-time deliveries tailored to meet the unique needs of your business.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg sm:rounded-full bg-white text-[#0F172A] hover:bg-slate-100 px-7 py-3.5 text-sm sm:text-base font-semibold shadow-lg shadow-black/30 transition-all active:scale-95"
                >
                  Get a Quote
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 text-sm font-semibold backdrop-blur-sm transition-all"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* --- 'Who We Are' + Left Image + Right Content + 4-Column Stats Grid --- */}
      <section aria-labelledby="who-we-are-heading" className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-100">
        <Container className="max-w-6xl">
          {/* Top Row: Small Image on Left, Content Adjusted to Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Sleek Small Image Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-200/90 bg-slate-900 group">
                <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] relative">
                  <LazyImage
                    src="/images/ftl-freight.jpg"
                    alt="Suryank Logistic dedicated commercial container transport on Indian highway"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle vignette gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  />
                  {/* Floating Metric Pill */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-200/90 shadow-md flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Operational Freight Volume
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        <RunningNumber value="₹3 Cr." /> Annual Turnover
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Content Adjusted to Right */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span id="who-we-are-heading" className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  WHO WE ARE
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] leading-[1.25] tracking-tight">
                We are a trusted freight and logistics company, delivering timely, secure, and cost-effective solutions for businesses of all sizes across India.
              </h2>

              <p className="mt-5 font-sans text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Managing a total annual turnover of <strong className="font-semibold text-slate-900"><RunningNumber value="₹3 Crores" /></strong> backed by <strong className="font-semibold text-slate-900"><RunningNumber value="7" /> years of experience</strong>, Suryank Logistic orchestrates domestic road haulage, dedicated Full Truckload (FTL), and strategic godown networks. Directing operations from our Kolkata headquarters with major staging hubs in Vapi, Ankleshwar, and Surat, we deliver uncompromised cargo safety, zero-loss transit, and verified on-time performance for commercial enterprises across 3+ states.
              </p>

              {/* Professional Value Badges */}
              <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-900">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-slate-700"><RunningNumber value="₹3 Cr." /> Yearly Turnover</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-900">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-slate-700"><RunningNumber value="4+" /> Godowns &amp; Hubs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-900">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-slate-700"><RunningNumber value="3+" /> States Fleet</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Stats Grid */}
          <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {statsData.map((stat) => (
              <div key={stat.label}>
                <p className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight">
                  <RunningNumber value={stat.value} />
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-slate-500 leading-normal">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
