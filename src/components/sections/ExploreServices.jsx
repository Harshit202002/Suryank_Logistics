'use client';

import { useState } from 'react';
import Image from 'next/image';
import LazyImage from '@/components/ui/LazyImage';
import RunningNumber from '@/components/ui/RunningNumber';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/data/site';

const serviceSlides = [
  [
    {
      id: 'ftl',
      title: 'Full Truckload (FTL) Heavy Freight',
      tag: '(Factory-to-Warehouse · Dedicated Fleet)',
      image: '/images/ftl-freight.jpg',
      alt: 'Heavy commercial container freight truck moving cargo on Indian National Highway',
    },
    {
      id: 'godown',
      title: 'Strategic Godown Hubs & Staging',
      tag: '(Regional · 4+ City Godowns)',
      image: '/images/godown-network.jpg',
      alt: 'Spacious Indian logistics warehouse interior with inventory inspection on racking',
    },
  ],
  [
    {
      id: 'ltl',
      title: 'Scheduled LTL & Cargo Consolidation',
      tag: '(Daily Express Hub-to-Hub Runs)',
      image: '/images/ltl-consolidation.jpg',
      alt: 'Modern parcel sorting line and package dispatch center in Indian logistics terminal',
    },
    {
      id: 'project',
      title: 'Industrial Cargo & Bulk Consignments',
      tag: '(Heavy Haulage · Route Permits)',
      image: '/images/project-cargo.jpg',
      alt: 'Heavy industrial container reach stacker operating in logistics terminal container yard',
    },
  ],
];

export default function ExploreServices() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = serviceSlides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const activeCards = serviceSlides[currentSlide];

  return (
    <section
      id="explore-services"
      aria-labelledby="explore-services-heading"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <Container className="max-w-6xl">
        {/* --- Top Block: About Us Editorial Statement + Stats --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start pb-16 lg:pb-20 border-b border-slate-200">
          {/* Left: Tag + Centered Prominent Logo Icon */}
          <div className="lg:col-span-4 relative flex flex-col justify-between self-stretch">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  ABOUT US
                </span>
              </div>
            </div>

            {/* Prominent Company Logo Icon in the middle of the left area */}
            <div className="my-auto py-6 hidden lg:flex items-center justify-start">
              <Image
                src="/images/icon_img.png"
                alt="Suryank Logistic Logo"
                width={200}
                height={170}
                className="h-32 sm:h-36 lg:h-40 w-auto object-contain transition-transform duration-300 hover:scale-105"
                priority
              />
            </div>
          </div>

          {/* Right: Statement + 3-Col Stats */}
          <div className="lg:col-span-8">
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[32px] font-normal leading-[1.35] text-[#0F172A]">
              At <strong className="font-bold text-[#0F172A]">SURYANK LOGISTIC</strong>, We combine road freight{' '}
              <strong className="font-bold text-[#0F172A]">expertise</strong> and dedicated godown networks to deliver cargo with{' '}
              <span className="text-[#64748B]">speed, confidence, and reliability across India.</span>
            </h2>

            {/* 3-Column Stats Row */}
            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-slate-100">
              <div>
                <p className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <RunningNumber value="7" /> <span className="text-[#94A3B8] font-bold text-base sm:text-xl lg:text-2xl">YR</span>
                </p>
                <p className="mt-1.5 text-xs text-[#64748B] font-medium leading-relaxed">
                  Years of Experience
                </p>
              </div>

              <div>
                <p className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <RunningNumber value="3+" /> <span className="text-[#94A3B8] font-bold text-base sm:text-xl lg:text-2xl">ST</span>
                </p>
                <p className="mt-1.5 text-xs text-[#64748B] font-medium leading-relaxed">
                  States Connected
                </p>
              </div>

              <div>
                <p className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <RunningNumber value="4+" /> <span className="text-[#94A3B8] font-bold text-base sm:text-xl lg:text-2xl">GD</span>
                </p>
                <p className="mt-1.5 text-xs text-[#64748B] font-medium leading-relaxed">
                  City Godowns &amp; Hubs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Middle Block: Explore Our Services Header & Cards --- */}
        <div className="pt-16 sm:pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                  OUR CAPABILITIES
                </span>
              </div>
              <h3
                id="explore-services-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0F172A] leading-[1.18]"
              >
                Explore Our Freight Services
              </h3>
            </div>

            {/* Arrows & Dynamic Slide Counter */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous services slide"
                  onClick={prevSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-800 transition-colors hover:border-[#0F172A] hover:bg-slate-100 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next services slide"
                  onClick={nextSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-800 transition-colors hover:border-[#0F172A] hover:bg-slate-100 active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#64748B]">
                (SERVICES 0{currentSlide * 2 + 1}/04)
              </span>
            </div>
          </div>

          {/* 2-Column Large Visual Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {activeCards.map((card) => (
              <div key={card.id} className="group">
                <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] bg-slate-100 aspect-[16/11] relative shadow-sm hover:shadow-md transition-shadow">
                  <LazyImage
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    wrapperClassName="absolute inset-0"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <h4 className="font-sans text-base lg:text-lg font-bold text-[#0F172A] group-hover:text-black transition-colors">
                    {card.title}
                  </h4>
                  <span className="font-mono text-xs font-medium text-[#64748B] flex-shrink-0">
                    {card.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Bottom Row: Manager Badge + Impact Statement + CTA --- */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Manager Badge */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 overflow-hidden rounded-2xl bg-white border border-slate-200/90 flex-shrink-0 shadow-sm relative">
                <LazyImage
                  src="/images/gautam-choudhary.jpg"
                  alt={`${siteConfig.contact.proprietor} - Founder & Proprietor`}
                  fill
                  sizes="64px"
                  wrapperClassName="w-full h-full"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-sans text-base font-bold text-[#0F172A] leading-tight">
                  {siteConfig.contact.proprietor}
                </p>
                <p className="text-xs text-[#64748B] mt-0.5 font-medium">
                  Founder &amp; Proprietor · Operations Desk
                </p>
              </div>
            </div>
          </div>

          {/* Right: Closing Statement & Get a Quote button */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-sans text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#0F172A] max-w-xl">
              We deliver logistics solutions that move your business forward, simplifying shipping so you can focus on growth.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0F172A] hover:bg-black text-white px-7 py-3.5 text-sm font-bold shadow-md shadow-slate-900/20 transition-all flex-shrink-0 active:scale-95"
            >
              <span>Get a Quote</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs font-bold leading-none">
                ↗
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
