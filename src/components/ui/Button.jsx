import { cn } from '@/lib/cn';

const base =
  'inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-95';

const variants = {
  primary: 'bg-[#0F172A] text-white hover:bg-black shadow-sm',
  light: 'bg-white text-[#0F172A] hover:bg-slate-100 shadow-sm',
  dark: 'bg-[#0F172A] text-white hover:bg-black shadow-sm',
  outline: 'border border-slate-300 bg-transparent text-[#0F172A] hover:bg-slate-50',
};

const sizes = {
  sm: 'px-5 py-2.5 text-xs font-semibold rounded-full uppercase tracking-wider',
  md: 'px-6 py-3 text-sm font-semibold rounded-full',
  lg: 'px-8 py-4 text-base font-semibold rounded-full',
};

export default function Button({ href, variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <a href={href} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </a>
  );
}
