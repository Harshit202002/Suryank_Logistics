import Container from '@/components/ui/Container';
import { siteConfig } from '@/data/site';

function PhoneIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function MailIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

function LocationIcon({ className = 'w-4 h-4 text-[#E5252A]' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

export default function Quote() {
  return (
    <Container as="section" id="quote" aria-labelledby="quote-title" className="py-20 lg:py-28">
      {/* --- Main Angled Banner Container matching reference composition --- */}
      <div className="relative rounded-[32px] overflow-hidden shadow-2xl min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex items-center bg-slate-950 border border-slate-800">
        {/* Background Warehouse Photography (Positioned on the Right) */}
        <div
          className="absolute inset-0 bg-cover bg-center sm:bg-[center_right_10%] bg-no-repeat z-0"
          style={{ backgroundImage: "url('/images/dispatch-guarantee.jpg')" }}
          role="img"
          aria-label="Suryank Logistic warehouse operations supervisors and dispatch guarantee"
        />

        {/* Right-Side Subtle Vignette Overlay for Depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 sm:bg-none pointer-events-none"
        />

        {/* Red Accent Edge Slice along the diagonal slant */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full bg-[#E5252A] hidden md:block z-[1]"
          style={{
            clipPath: 'polygon(0 0, 61.2% 0, 41.2% 100%, 0 100%)',
          }}
        />

        {/* Dynamic Angled Dark Slate Polygon matching reference geometry */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#0A0F1D] z-[2] hidden md:block"
          style={{
            clipPath: 'polygon(0 0, 60.4% 0, 40.4% 100%, 0 100%)',
          }}
        />

        {/* Mobile full-width dark gradient overlay (under 768px) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/95 to-[#0F172A]/75 md:hidden z-[2]"
        />

        {/* Left-Aligned Text Content Grid */}
        <div className="relative z-10 w-full max-w-xl p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          {/* Standardized Section Eyebrow matching whole website */}
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
              DISPATCH ASSISTANCE
            </span>
          </div>

          {/* Bold Geometric Uppercase Headline matching reference typography */}
          <h2
            id="quote-title"
            className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-[1.08]"
          >
            OUR FREIGHT
            <br />
            GUARANTEE
          </h2>

          {/* Description Copy */}
          <p className="mt-4 sm:mt-5 text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-200 font-normal">
            All road freight dispatches are backed by our verified vehicle placement guarantee within 2 to 4 hours across major commercial corridors (Gujarat to Eastern India). With 100% verified E-way bill compliance, sealed tamper-evident container fleets, and active 24/7 GPS operations tracking, we commit to zero transit loss and on-time warehouse delivery.
          </p>

          {/* Contact Coordinates Strip */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-slate-300">
            <span className="inline-flex items-center gap-2 text-white">
              <PhoneIcon className="w-4 h-4 text-[#E5252A]" />
              <span>Call / WhatsApp: {siteConfig.contact.phoneDisplay}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MailIcon className="w-4 h-4 text-[#E5252A]" />
              <span>{siteConfig.contact.email}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <LocationIcon className="w-4 h-4 text-[#E5252A]" />
              <span>Kolkata Headquarter Hub</span>
            </span>
          </div>

          {/* Rounded Pill Action Buttons matching reference style */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#0F172A] hover:bg-slate-100 px-8 py-3.5 text-xs sm:text-sm font-bold shadow-lg transition-all active:scale-95"
            >
              Contact Us →
            </a>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 text-xs sm:text-sm font-bold backdrop-blur-sm transition-all"
            >
              <PhoneIcon className="w-4 h-4 text-white" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}
