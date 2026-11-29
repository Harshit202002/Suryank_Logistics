import Link from 'next/link';
import Container from '@/components/ui/Container';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import { services } from '@/data/site';

export const metadata = {
  title: 'Our Services | Suryank Logistic - Pan-India Road Freight & Warehouses',
  description:
    'Comprehensive road freight solutions across India: Inter-City Truck Freight, Warehousing & Distribution, Supply Chain Management, and E-Commerce Logistics.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Our Services | Suryank Logistic - Pan-India Road Freight & Warehouses',
    description:
      'Comprehensive road freight solutions across India: Inter-City Truck Freight, Warehousing & Distribution, Supply Chain Management, and E-Commerce Logistics.',
    url: '/services',
  },
};

const detailedOfferings = [
  {
    title: 'Full Truckload (FTL) Heavy Freight',
    badge: 'Point-to-Point Direct',
    desc: 'Dedicated 32ft single/multi-axle container trucks, 24ft vehicles, and trailers engineered for point-to-point industrial freight from factory gates to distribution centers.',
    points: [
      'Direct factory loading with sealed security locks',
      'No mid-transit transshipment or offloading risks',
      'Guaranteed transit turnaround times between major metros',
      'Real-time GPS vehicle tracking with 24/7 operations desk',
    ],
  },
  {
    title: 'Scheduled Less-Than-Truckload (LTL) & Consolidation',
    badge: 'Cost-Optimized Express',
    desc: 'Daily scheduled consolidation runs connecting commercial centers across India, allowing businesses to dispatch smaller cargo consignments with high cost-efficiency.',
    points: [
      'Daily scheduled hub-to-hub express departures',
      'Systematic palletization and carton barcode labeling',
      'Reduced shipping costs without sacrificing delivery reliability',
      'Flexible pickup from supplier warehouses and godowns',
    ],
  },
  {
    title: 'Strategic City Godowns & Warehouse Staging',
    badge: '100+ Commercial Godowns',
    desc: 'Extensive godown network situated in high-density industrial hubs including Kolkata, Vapi, Ankleshwar, and Surat for transit staging, sorting, and last-mile dispatch.',
    points: [
      'Dry, clean, and secure industrial warehouse storage space',
      'Safe palletized racking and mechanized forklift handling',
      'Short-term transit buffering and long-term consignment storage',
      'Dedicated on-site supervisors and inventory dispatch logs',
    ],
  },
  {
    title: 'Commercial Parcel & B2B Vendor Consignments',
    badge: 'Vendor-to-Market',
    desc: 'Structured logistics pipelines connecting manufacturers, wholesale distributors, and retail vendor networks with scheduled city godown deliveries.',
    points: [
      'Specialized handling for FMCG, textiles, chemicals, and industrial parts',
      'Safe loading with protective cushioning and waterproof tarpaulins',
      'Prompt delivery handoff with digitally signed proof of delivery (POD)',
      'Flexible reverse logistics and returns consolidation',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* --- Page Hero Banner --- */}
      <section className="relative min-h-[460px] sm:min-h-[520px] flex items-end overflow-hidden pb-16 sm:pb-20 pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/service-truck.jpg')" }}
          role="img"
          aria-label="Commercial truck fleet on Indian highway"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-[#0F172A]/40 z-[1]"
        />

        <Container className="relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                COMPREHENSIVE ROAD LOGISTICS
              </span>
            </div>
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Tailored Freight &amp; Warehouse Solutions Across India
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Connecting factories, suppliers, distributors, and city markets with precision linehaul transport and secure godown storage.
            </p>
          </div>
        </Container>
      </section>

      {/* --- 2x2 Bento Services Grid --- */}
      <Services />

      {/* --- Detailed Service Offerings --- */}
      <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-100">
        <Container className="max-w-6xl">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                DETAILED CAPABILITIES
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Specialized Solutions for Modern Supply Chains
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether moving full 32ft container loads or coordinating regular godown consolidation, our fleet infrastructure delivers dependable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {detailedOfferings.map((offering) => (
              <div
                key={offering.title}
                className="rounded-3xl bg-white border border-slate-200/90 p-8 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs font-bold uppercase px-3 py-1 rounded-full bg-slate-100 text-[#0F172A] border border-slate-200">
                    {offering.badge}
                  </span>
                </div>
                <h3 className="font-sans text-2xl font-bold text-[#0F172A] mb-3">
                  {offering.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {offering.desc}
                </p>

                <ul className="space-y-2.5 pt-6 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  {offering.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-[#E5252A] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* --- How It Works Process --- */}
      <Process />

      {/* --- Action CTA --- */}
      <section className="py-20 bg-white">
        <Container className="max-w-6xl">
          <div className="rounded-3xl bg-[#0F172A] p-8 sm:p-12 lg:p-16 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="font-sans text-3xl sm:text-4xl font-bold leading-tight">
                Need customized freight dispatch or godown space?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Our Kolkata operations team provides competitive route rates and immediate vehicle allocation for all major Indian transit lanes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#0F172A] hover:bg-slate-100 px-8 py-4 text-sm font-bold shadow-lg transition-all active:scale-95 text-center"
              >
                Request a Quote ↗
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

