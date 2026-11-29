import Container from '@/components/ui/Container';
import { processSteps } from '@/data/site';

function StepIcon({ name, featured }) {
  if (name === 'booking') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    );
  }
  if (name === 'warehouse') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    );
  }
  if (name === 'truck') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a2 2 0 104 0m-10 0a2 2 0 104 0" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  );
}

export default function Process() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-title"
      className="bg-[#0F172A] py-20 lg:py-28 text-white relative overflow-hidden"
    >
      <Container className="max-w-7xl relative z-10">
        {/* Section Header matching reference image layout */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A]" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
              HOW IT WORKS
            </span>
          </div>
          <h2
            id="process-title"
            className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.18]"
          >
            Comprehensive Freight &amp;
            <br className="hidden sm:inline" />
            Delivery Solutions
          </h2>
        </div>

        {/* 4 Cards Grid with Distinctive Top Arch Silhouette */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-7 pt-4">
          {processSteps.map((step, index) => (
            <div
              key={step.step}
              data-scroll="fade-up"
              data-delay={String((index + 1) * 100)}
              className="relative pt-12 pb-8 px-6 bg-white rounded-3xl text-slate-900 flex flex-col items-center text-center shadow-xl transition-all duration-300 hover:-translate-y-1.5 group"
            >
              {/* Seamless Protruding Top Arch matching reference design */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${step.featured
                      ? 'bg-[#E5252A] text-white shadow-md shadow-red-500/30'
                      : 'bg-slate-100 text-slate-700 group-hover:bg-slate-200'
                    }`}
                >
                  <StepIcon name={step.icon} featured={step.featured} />
                </div>
              </div>

              {/* Step Number Tag */}
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                STEP {step.step}
              </span>

              {/* Card Title */}
              <h3 className="font-sans text-lg sm:text-xl font-bold text-slate-900 mt-2">
                {step.title}
              </h3>

              {/* Card Description */}
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                {step.text}
              </p>

              {/* Card Bottom CTA (Button on Featured Card, Link on Others) */}
              <div className="mt-6 pt-2 w-full flex justify-center">
                {step.featured ? (
                  <a
                    href={step.actionHref}
                    className="inline-flex items-center justify-center rounded-full bg-[#E5252A] hover:bg-[#c91d22] text-white px-6 py-2.5 text-xs font-bold shadow-md shadow-red-500/25 transition-all active:scale-95"
                  >
                    {step.actionText}
                  </a>
                ) : (
                  <a
                    href={step.actionHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-950 transition-colors group-hover:gap-2"
                  >
                    <span>{step.actionText}</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
