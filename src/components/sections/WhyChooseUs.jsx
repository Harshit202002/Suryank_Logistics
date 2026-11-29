import Container from '@/components/ui/Container';

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 5h12v11H2zM14 9h4.5l3.5 3.5V16h-8" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="17.5" cy="18" r="2.5" />
        <path d="M5 9h6M5 12h4" />
      </svg>
    ),
    title: 'Fast & Secure Delivery',
    text: 'We prioritize transit speed and safety, ensuring your commercial goods arrive on time and in perfect condition across every Indian city.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: 'Custom Shipping Plans',
    text: 'Every business is different. We tailor road freight strategies that fit your timeline, budget, cargo volume, and godown storage requirements.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    title: '24/7 Tracking & Support',
    text: 'Stay informed with real-time shipment updates, direct communication with our Kolkata operations desk, and prompt delivery handoff.',
  },
];

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-white py-16 lg:py-24">
      <Container className="max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] bg-slate-950 p-7 sm:p-10 lg:p-14 min-h-[620px] lg:min-h-[660px] flex items-center shadow-2xl">
          {/* Background Image: Reach stacker and container yard */}
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: "url('/images/why-choose-us.jpg')" }}
            role="img"
            aria-label="Commercial container yard and freight machinery"
          />

          {/* Left Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 sm:via-slate-950/50 to-transparent z-[1]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-slate-950/40 lg:hidden z-[1]"
          />

          {/* Inner Content Grid */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Heading & Get a Quote Buttons */}
            <div className="lg:col-span-7 flex flex-col justify-between self-stretch py-2">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                    WHY CHOOSE US
                  </span>
                </div>
                <h2
                  id="why-choose-heading"
                  className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-white tracking-tight max-w-lg"
                >
                  Why Businesses Choose Us For Their Road Freight &amp; Logistics
                </h2>
              </div>

              {/* Get a Quote pill + arrow button */}
              <div className="mt-10 sm:mt-16 flex items-center gap-2.5">
                <a
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0F172A] shadow-md hover:bg-slate-100 transition-colors"
                >
                  Get a Quote
                </a>
                <a
                  href="/contact"
                  aria-label="Request a quote arrow"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F172A] font-bold text-sm shadow-md hover:bg-slate-100 transition-colors"
                >
                  ↗
                </a>
              </div>
            </div>

            {/* Right: 3 Stacked White Floating Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-4.5">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] bg-white p-6 lg:p-7 shadow-xl shadow-slate-950/15 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#0F172A]">
                    {item.icon}
                  </div>
                  <h3 className="font-sans text-lg lg:text-[19px] font-bold text-[#0F172A] mb-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#64748B]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

