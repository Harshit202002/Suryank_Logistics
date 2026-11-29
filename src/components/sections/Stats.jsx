import Container from '@/components/ui/Container';
import RunningNumber from '@/components/ui/RunningNumber';
import { stats } from '@/data/site';

export default function Stats() {
  return (
    <Container as="section" aria-label="Company highlights" className="relative z-10 -mt-12">
      <div className="grid grid-cols-2 gap-6 rounded-2xl bg-white p-6 shadow-[0_12px_40px_rgba(6,56,70,.14)] sm:p-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-sans text-3xl font-bold sm:text-4xl lg:text-[40px] text-[#0F172A]">
              <RunningNumber value={s.value} />
            </p>
            <p className="mt-1 text-[15px] text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
