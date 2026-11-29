import Link from 'next/link';
import Container from '@/components/ui/Container';
import Logo from '@/components/ui/Logo';
import { siteConfig, navLinks } from '@/data/site';

export default function Footer() {
  const { contact, name } = siteConfig;

  return (
    <footer className="bg-[#0A0F1D] text-sm text-slate-400 border-t border-slate-800">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-4 md:items-start pb-10 border-b border-slate-800">
          {/* Col 1: Brand Logo & Tagline */}
          <div className="md:col-span-1">
            <Logo light={false} />
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {siteConfig.tagline}. Moving commercial shipments across Indian cities from warehouse to warehouse exclusively through dedicated truck fleets.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="font-sans font-bold text-white mb-3 text-xs uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Office & Compliance */}
          <div>
            <h4 className="font-sans font-bold text-white mb-3 text-xs uppercase tracking-wider">
              Office &amp; Godown Desk
            </h4>
            <p className="text-xs leading-relaxed text-slate-400">{contact.address}</p>
            <p className="mt-2 text-xs text-slate-300 font-mono">GSTIN: {contact.gstin}</p>
          </div>

          {/* Col 4: Direct Contacts */}
          <div>
            <h4 className="font-sans font-bold text-white mb-3 text-xs uppercase tracking-wider">
              Direct Contact
            </h4>
            <p className="text-xs text-slate-400">
              Proprietor: <span className="text-white font-medium">{contact.proprietor}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Mob:{' '}
              <a
                href={`tel:${contact.phone}`}
                className="text-white hover:text-slate-200 transition-colors"
              >
                {contact.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              E-mail:{' '}
              <a
                href={`mailto:${contact.email}`}
                className="text-white hover:text-slate-200 transition-colors"
              >
                {contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <p>Pan-India Road Transport · Godown &amp; Warehouse Logistics</p>
        </div>
      </Container>
    </footer>
  );
}
