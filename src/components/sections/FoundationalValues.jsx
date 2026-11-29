import Container from '@/components/ui/Container';

export default function FoundationalValues() {
  return (
    <section aria-labelledby="values-heading" className="bg-white py-20 lg:py-28">
      <Container className="max-w-6xl">
        {/* Centered Heading in Sleek High-Contrast Typography */}
        <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
              CORE VALUES
            </span>
          </div>
          <h2
            id="values-heading"
            className="font-sans text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-[1.2]"
          >
            Foundational Values
            <br />
            for Sustainable Growth
          </h2>
        </div>

        {/* Asymmetrical Bento Grid: 3 : 2 : 2 on Row 1, and 2 : 2 : 3 on Row 2 */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-7 lg:gap-6">
          {/* Card 1: WIDE (md:col-span-3) */}
          <div data-scroll="fade-up" data-delay="100" className="flex flex-col justify-start rounded-[24px] bg-slate-50 border border-slate-200/80 p-6 lg:p-7 md:col-span-3 transition-all duration-300 hover:shadow-md hover:bg-white">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F172A] border border-slate-200/80 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="13" rx="2" />
                <path d="M7 10h5M7 13h9" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-2">
              Optimize
              <br />
              Transportation Plan
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
              Save valuable transit time by creating efficient transportation and delivery routes between regional manufacturing hubs and city godowns across India.
            </p>
          </div>

          {/* Card 2: COMPACT - SOLID MIDNIGHT CHARCOAL / BLACK (md:col-span-2) */}
          <div data-scroll="fade-up" data-delay="200" className="flex flex-col justify-start rounded-[24px] bg-[#0F172A] p-6 lg:p-7 text-white md:col-span-2 shadow-xl shadow-slate-900/15 transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 5h12v11H2zM14 9h4.5l3.5 3.5V16h-8" />
                <circle cx="6" cy="18" r="2.5" />
                <circle cx="17.5" cy="18" r="2.5" />
                <path d="M5 9h6M5 12h4" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-white leading-tight mb-2">
              Maximize
              <br />
              Vehicle Fill Rate
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-300">
              Increase productivity and reduce vehicle counts needed for delivery with balanced Full Truckload (FTL) and Part Truckload (PTL) packing.
            </p>
          </div>

          {/* Card 3: COMPACT (md:col-span-2) */}
          <div data-scroll="fade-up" data-delay="300" className="flex flex-col justify-start rounded-[24px] bg-slate-50 border border-slate-200/80 p-6 lg:p-7 md:col-span-2 transition-all duration-300 hover:shadow-md hover:bg-white">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F172A] border border-slate-200/80 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-2">
              Management
              <br />
              Made Easy
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
              Managing transportation and tracking delivery progress across city godowns in real time is simple and seamless.
            </p>
          </div>

          {/* Card 4: COMPACT (md:col-span-2) */}
          <div data-scroll="fade-up" data-delay="150" className="flex flex-col justify-start rounded-[24px] bg-slate-50 border border-slate-200/80 p-6 lg:p-7 md:col-span-2 transition-all duration-300 hover:shadow-md hover:bg-white">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F172A] border border-slate-200/80 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-2">
              Pan-India
              <br />
              Godown Network
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
              Managing transit godowns in major Indian cities ensuring safe consignment staging and organized inter-city loading.
            </p>
          </div>

          {/* Card 5: COMPACT (md:col-span-2) */}
          <div data-scroll="fade-up" data-delay="250" className="flex flex-col justify-start rounded-[24px] bg-slate-50 border border-slate-200/80 p-6 lg:p-7 md:col-span-2 transition-all duration-300 hover:shadow-md hover:bg-white">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F172A] border border-slate-200/80 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-2">
              Assign Trucks
              <br />
              Dependably
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
              Allocating dedicated linehaul trucks and verified fleet drivers to customer consignments across all major transit lanes.
            </p>
          </div>

          {/* Card 6: WIDE (md:col-span-3) */}
          <div data-scroll="fade-up" data-delay="350" className="flex flex-col justify-start rounded-[24px] bg-slate-50 border border-slate-200/80 p-6 lg:p-7 md:col-span-3 transition-all duration-300 hover:shadow-md hover:bg-white">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F172A] border border-slate-200/80 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3 className="font-sans text-lg lg:text-[20px] font-bold text-[#0F172A] leading-tight mb-2">
              Improve
              <br />
              Dispatch Efficiency
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
              Optimizing on-ground loading turnaround times at partner godowns so your supply chain keeps moving without transit bottlenecks.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
