import Hero from '@/components/sections/Hero';
import FoundationalValues from '@/components/sections/FoundationalValues';
import Services from '@/components/sections/Services';
import ExploreServices from '@/components/sections/ExploreServices';
import WarehouseNetwork from '@/components/sections/WarehouseNetwork';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import Process from '@/components/sections/Process';
import FAQ from '@/components/sections/FAQ';
import Quote from '@/components/sections/Quote';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FoundationalValues />
      <Services />
      <ExploreServices />
      <WarehouseNetwork />
      <WhyChooseUs />
      <Testimonials />
      <Process />
      <FAQ />
      <Quote />
    </>
  );
}
