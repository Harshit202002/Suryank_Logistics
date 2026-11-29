import { siteConfig } from '@/data/site';

export const metadata = {
  title: 'Contact Us | Suryank Logistic - Freight Booking & Regional Hubs',
  description:
    'Contact Gautam Choudhary and the Suryank Logistic operations desk. Booking hotlines and regional godown coordinators in Kolkata, Vapi, Ankleshwar, and Surat.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | Suryank Logistic - Freight Booking & Regional Hubs',
    description:
      'Contact Gautam Choudhary and the Suryank Logistic operations desk. Booking hotlines and regional godown coordinators in Kolkata, Vapi, Ankleshwar, and Surat.',
    url: '/contact',
  },
};

export default function ContactLayout({ children }) {
  return children;
}

