/**
 * Single source of truth for site content.
 * Updated for Suryank Logistic - Domestic Indian Truck Freight & Warehousing Network.
 */
export const siteConfig = {
  name: 'Suryank Logistic',
  shortName: 'Suryank',
  tagline: 'Pan-India Truck Logistics & Godown Network',
  description:
    'Dedicated truck transport and godown storage connecting Indian cities. We move shipment orders for manufacturers, vendors, and customers from warehouse to warehouse with full reliability.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.suryanklogistic.com',
  keywords: [
    'truck logistics india',
    'pan india truck freight',
    'godown network india',
    'warehouse to warehouse transport',
    'manufacturer shipment orders',
    'vendor parcel shipping',
    'intercity truck transport',
    'b2b road logistics india',
    'kolkata logistics company',
    'suryank logistic',
  ],
  turnover: '₹3 Cr.',
  annualTurnover: '₹3 Crores Annual Freight Turnover',
  contact: {
    proprietor: 'Gautam Choudhary',
    phone: '+91 7980003606',
    phoneDisplay: '+91 79800 03606',
    email: 'gautamchoudhary4567@gmail.com',
    gstin: '19AJMPC3962A2ZD',
    address: '26/2, Armenian Street, Jhagra Kothi, Ground Floor, Kolkata - 700001',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700001',
    country: 'India',
  },
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact Us', href: '/contact' },
];

export const headquarter = {
  id: 'kolkata-hq',
  city: 'Kolkata Headquarter',
  state: 'West Bengal',
  hubName: 'Central Corporate Headquarter',
  tag: 'Founder & Central Operations Desk',
  contactPerson: 'Gautam Choudhary',
  role: 'Founder & Proprietor',
  phones: ['+91 79800 03606'],
  rawPhones: ['+917980003606'],
  address: '26/2, Armenian Street, Jhagra Kothi, Ground Floor, Kolkata - 700001',
  badge: 'Central Headquarter',
};

export const warehouses = [
  {
    id: 'vapi',
    city: 'Vapi',
    state: 'Gujarat',
    hubName: 'Vapi Logistics Hub',
    tag: 'Industrial Belt Hub',
    contactPerson: 'Subodh Kumar Singh',
    phones: ['+91 93742 22251'],
    rawPhones: ['9374222251'],
    address: 'Plot No-136, Sima Pakagine Compound, GIDC 2nd Phase, Near Sima kanta, Vapi - 396195',
    badge: 'Manufacturing Hub',
    featured: false,
  },
  {
    id: 'kolkata',
    city: 'Kolkata Godown',
    state: 'West Bengal',
    hubName: 'Kolkata Godown & Dispatch Hub',
    tag: 'Eastern Corridor Staging',
    contactPerson: 'Rinku Singh',
    phones: ['+91 70038 68267'],
    rawPhones: ['7003868267'],
    address: 'Near Pariwar Kanta, Star Battery Compound, Old Delhi Road, Dankuni, West Bengal',
    badge: 'Kolkata Godown',
    featured: false,
  },
  {
    id: 'ankleshwar',
    city: 'Ankleshwar',
    state: 'Gujarat',
    hubName: 'Ankleshwar Godown Hub',
    tag: 'Chemical & Industrial Zone',
    contactPerson: 'Shakti',
    phones: ['+91 70147 45876', '+91 97262 11558'],
    rawPhones: ['7014745876', '9726211558'],
    address: 'Plot No - 2900/39, New Indiochem Compound, Opp. Cadila Gate No - 3, Near Atul Ltd., GIDC, Ankleshwar - 393002',
    badge: 'Linehaul Staging',
    featured: false,
  },
  {
    id: 'surat',
    city: 'Surat',
    state: 'Gujarat',
    hubName: 'Surat Logistics Godown',
    tag: 'Textile & Commercial Hub',
    contactPerson: 'Amrendra Kumar Singh',
    phones: ['+91 81281 49165'],
    rawPhones: ['8128149165'],
    address: 'C/o - Sai Baba Express, Godown No. 23, Dhruv Compound - 2, Near Shyam Sangini Market, Saniya Ahemad Road, Saroli, Surat - 395010.',
    badge: 'Commercial Depot',
    featured: false,
  },
];

export const stats = [
  { value: '3+', label: 'States & UTs connected' },
  { value: '4+', label: 'City godowns & hubs' },
  { value: '100%', label: 'Dedicated truck fleet' },
  { value: '24/7', label: 'Dispatch & operations desk' },
];

export const services = [
  {
    icon: 'truck',
    title: 'Inter-City Truck Freight',
    text: 'Scheduled road transport moving commercial parcels and bulk freight directly from warehouse to warehouse across Indian cities.',
  },
  {
    icon: 'warehouse',
    title: 'Godown & Warehousing Network',
    text: 'Strategically positioned godowns in major commercial cities for secure storage, consolidation, and transit dispatch.',
  },
  {
    icon: 'vendor',
    title: 'Manufacturer & Vendor Shipments',
    text: 'Tailored pickup and linehaul shipping directly connecting factories, suppliers, and distributors based on market demand.',
  },
  {
    icon: 'parcel',
    title: 'Customer Parcel & Order Delivery',
    text: 'Reliable parcel handling tailored to customer delivery schedules, with safe loading, transit, and city godown offloading.',
  },
];

export const testimonials = [
  {
    id: 't1',
    author: 'Rameshwar Patel',
    role: 'VP Supply Chain & Logistics',
    company: 'Gujarat Polymers & Industrial Synthetics Ltd',
    location: 'Ankleshwar – Kolkata Transit Corridor',
    rating: 5,
    metric: '1,200+ Tons Moved · Zero Loss',
    quote:
      'Suryank Logistic has been handling our weekly 32ft multi-axle container truck dispatches from Ankleshwar to our eastern distribution godowns. Their zero-damage record, sealed vehicle security, and direct coordination give our plant complete peace of mind.',
    badge: 'Industrial Polymers',
  },
  {
    id: 't2',
    author: 'Amit Singhania',
    role: 'Managing Director',
    company: 'Surat Fabric Mills & Exports',
    location: 'Surat – Delhi NCR & Eastern Lanes',
    rating: 5,
    metric: '350+ Full Truckloads Handled',
    quote:
      'When moving high-value textile rolls and finished garments from Surat to city markets, waterproof container trucks and punctuality are non-negotiable. Gautam-ji’s operations desk consistently arranges pristine container trucks on two hours’ notice.',
    badge: 'Textile Manufacturing',
  },
  {
    id: 't3',
    author: 'Debashis Mukherjee',
    role: 'Head of Operations & Logistics',
    company: 'Bengal FMCG Distributors LLP',
    location: 'Kolkata – Regional Godown Network',
    rating: 5,
    metric: '15,000+ Cartons Dispatched Monthly',
    quote:
      'Their central godowns in Titagarh and Armenian Street provide outstanding flexibility. Whether we require buffer staging during peak seasonal demand or express inter-city linehaul, they execute with remarkable speed and direct accountability.',
    badge: 'FMCG Distribution',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Consignment Booking',
    shortTitle: 'Booking',
    text: 'Share your dispatch requirements, cargo tonnage, and target destination across our Kolkata, Vapi, Ankleshwar, or Surat corridors for immediate truck allocation.',
    actionText: 'Book Pickup →',
    actionHref: '/contact',
    featured: false,
    icon: 'booking',
  },
  {
    step: '02',
    title: 'Godown Staging & Safety',
    shortTitle: 'Staging',
    text: 'Consignments arrive at our regional city godowns, undergo verified weighment, protective palletizing, and loading with tamper-evident security seals.',
    actionText: 'Get a Quote ↗',
    actionHref: '/contact',
    featured: true,
    icon: 'warehouse',
  },
  {
    step: '03',
    title: 'Linehaul Truck Transit',
    shortTitle: 'Transit',
    text: 'Dedicated TATA and multi-axle container fleet transports your freight across 3+ states via prioritized national corridors under continuous GPS monitoring.',
    actionText: 'Fleet Desk →',
    actionHref: 'tel:+917980003606',
    featured: false,
    icon: 'truck',
  },
  {
    step: '04',
    title: 'Destination Delivery',
    shortTitle: 'Delivery',
    text: 'Punctual offloading at destination city godowns or direct doorstep offloading to consignees with verified electronic Proof of Delivery (POD).',
    actionText: 'Verified POD →',
    actionHref: '/contact',
    featured: false,
    icon: 'delivery',
  },
];

export const steps = processSteps;

export const faqs = [
  {
    id: 'faq-1',
    question: 'What types of freight and cargo does Suryank Logistic transport?',
    answer:
      'We handle domestic road freight across India, specializing in Full Truckload (FTL), Part Truckload (LTL), industrial raw materials, polymers, chemicals, textiles, consumer durables, and vendor parcel consignments. Our dedicated fleet includes 32ft multi-axle container trucks, closed container bodies, and heavy haulers.',
  },
  {
    id: 'faq-2',
    question: 'Which major routes and industrial corridors do you operate daily?',
    answer:
      'Our primary daily linehaul routes connect western industrial corridors (Vapi, Ankleshwar, and Surat in Gujarat) directly with eastern commercial hubs (Kolkata, Titagarh, and West Bengal), extending transit coverage across 3+ states nationwide.',
  },
  {
    id: 'faq-3',
    question: 'How is cargo safety and zero transit loss guaranteed?',
    answer:
      'Every vehicle in our fleet undergoes pre-trip mechanical inspection. Cargo is staged in weatherproof, CCTV-monitored godowns and transported in sealed container bodies with heavy-duty locks, continuous GPS operations desk tracking, and verified driver credentials.',
  },
  {
    id: 'faq-4',
    question: 'What is the company’s annual turnover and operational scale?',
    answer:
      'Suryank Logistic manages a total annual freight turnover of ₹3 Crores, backed by 7 years of road freight experience and a network of 4+ city godowns and staging hubs across 3+ states under the direct leadership of proprietor Gautam Choudhary.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer godown storage and inventory staging services?',
    answer:
      'Yes. We maintain dedicated regional godown hubs in Kolkata (Armenian Street & Titagarh), Vapi, Ankleshwar, and Surat. We provide temporary storage, consignment consolidation, buffer stock staging, and cross-docking facilities for manufacturers and suppliers.',
  },
  {
    id: 'faq-6',
    question: 'What documentation is required for interstate B2B freight movements?',
    answer:
      'Commercial shipments require a standard GST Tax Invoice, an active E-Way Bill (with updated Part B vehicle registration), and a Consignment Note / Bilty (LR). Our compliance team verifies all documentation prior to dispatch to ensure zero border checkpoint delays.',
  },
  {
    id: 'faq-7',
    question: 'How quickly can a dedicated container truck be placed for loading?',
    answer:
      'For established manufacturing corridors in Gujarat and West Bengal, dedicated container vehicles are typically staged at your factory or warehouse within 2 to 4 hours of booking confirmation.',
  },
];

export const placeholderRatings = '500+ Satisfied Vendors & Manufacturers';
