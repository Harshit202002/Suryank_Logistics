import LazyImage from '@/components/ui/LazyImage';
import Container from '@/components/ui/Container';

const servicesData = [
  {
    id: 'freight',
    title: 'Inter-City Road Freight',
    subtitle: 'Fast, Secure, And Dependable Transportation Options',
    image: '/images/service-truck.jpg',
    spanClass: 'sm:col-span-3',
    alt: 'Inter-City Road Freight - Fast, Secure, And Dependable Transportation Options',
  },
  {
    id: 'warehousing',
    title: 'Warehousing & Distribution',
    subtitle: 'Flexible Storage And Efficient Dispatch',
    image: '/images/service-warehouse.jpg',
    spanClass: 'sm:col-span-2',
    alt: 'Warehousing & Distribution - Flexible Storage And Efficient Dispatch',
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain Management',
    subtitle: 'End-To-End Solutions Customized To Your Needs',
    image: '/images/service-supplychain.jpg',
    spanClass: 'sm:col-span-2',
    alt: 'Supply Chain Management - End-To-End Solutions Customized To Your Needs',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Logistics',
    subtitle: 'Speedy Delivery For Your Online Stores',
    image: '/images/service-parcel.jpg',
    spanClass: 'sm:col-span-3',
    alt: 'E-Commerce Logistics - Speedy Delivery For Your Online Stores',
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="max-w-6xl">
        {/* Centered Section Heading */}
        <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
              OUR SERVICES
            </span>
          </div>
          <h2
            id="services-heading"
            className="font-sans text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#0F172A] leading-[1.2] tracking-tight"
          >
            Fast, Reliable, and
            <br />
            Secure Transportation Services
          </h2>
        </div>

        {/* 2x2 Asymmetric Bento Grid matching reference (Row 1: 3:2, Row 2: 2:3) */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {servicesData.map((service, i) => (
            <div
              key={service.id}
              data-scroll="fade-up"
              data-delay={String((i + 1) * 100)}
              className={`group relative overflow-hidden rounded-2xl h-[240px] xs:h-[260px] sm:h-[290px] md:h-[330px] lg:h-[350px] bg-slate-900 ${service.spanClass} shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <LazyImage
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 50vw"
                wrapperClassName="absolute inset-0"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle bottom gradient overlay - keeps top 60% of photo vivid and bright */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none"
              />
              {/* Card text anchored at bottom-left */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7 z-10">
                <h3 className="font-sans text-lg sm:text-xl lg:text-[22px] font-bold text-white leading-tight">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-white/85 font-normal leading-normal">
                  {service.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
