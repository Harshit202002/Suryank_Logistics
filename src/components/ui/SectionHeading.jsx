import { cn } from '@/lib/cn';

export default function SectionHeading({ id, eyebrow, title, light = false, align = 'left', className }) {
  return (
    <div className={cn(align === 'center' ? 'text-center mx-auto' : '', className)}>
      {eyebrow && (
        <div className={cn('inline-flex items-center gap-2 mb-3', align === 'center' ? 'justify-center' : '')}>
          <span className="w-2.5 h-2.5 rounded-sm bg-[#E5252A] flex-shrink-0" />
          <span className={cn('font-mono text-xs font-bold uppercase tracking-widest', light ? 'text-slate-300' : 'text-slate-500')}>
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        id={id}
        className={cn(
          'font-sans text-3xl font-bold leading-[1.18] tracking-tight sm:text-4xl lg:text-[42px]',
          light ? 'text-white' : 'text-[#0F172A]'
        )}
      >
        {title}
      </h2>
    </div>
  );
}
