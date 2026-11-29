'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import Container from '@/components/ui/Container';
import { navLinks } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <Container className="flex items-center justify-between py-5 lg:py-6">
        <Logo light={false} />

        {/* Center Nav: Only Home, About Us, Services, Contact Us */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-sm font-medium text-white/85">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`transition-all py-1 ${
                      isActive
                        ? 'text-white font-bold border-b-2 border-white'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA Button (Phone number removed) */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#0F172A] shadow-sm hover:bg-slate-100 transition-all active:scale-95"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {/* Mobile Menu */}
      {open && (
        <div id="mobile-menu" className="border-b border-slate-800 bg-[#0F172A]/98 backdrop-blur-md shadow-2xl lg:hidden">
          <Container className="pb-6 pt-3">
            <ul className="divide-y divide-slate-800/80 text-base font-medium text-white">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3.5 transition-colors ${
                      pathname === link.href ? 'text-white font-bold' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Link
                href="/contact"
                className="block rounded-full bg-white py-3 text-center text-sm font-bold text-[#0F172A] hover:bg-slate-100 transition-all"
                onClick={() => setOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
