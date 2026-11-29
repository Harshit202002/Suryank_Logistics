import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/data/site';

export default function Logo({ className = '', light = false }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={`inline-flex items-center gap-2 font-sans text-[22px] font-bold ${className}`}
    >
      <Image
        src="/images/icon_img.png"
        alt=""
        width={32}
        height={28}
        className="h-7 sm:h-8 w-auto object-contain flex-shrink-0"
        priority
      />
      <span className="tracking-tight leading-tight flex items-center">
        <span className={light ? 'text-[#0F172A]' : 'text-white'}>SURYANK&nbsp;</span>
        <span className={light ? 'text-slate-600 font-semibold' : 'text-slate-200 font-medium'}>LOGISTIC</span>
      </span>
    </Link>
  );
}
