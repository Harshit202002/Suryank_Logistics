export default function SectionSkeleton({ className = '' }) {
  return (
    <section className={`py-20 lg:py-28 bg-white ${className}`} aria-hidden="true">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <div className="max-w-2xl mb-12 animate-pulse">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2.5 h-2.5 rounded-sm bg-slate-300" />
            <div className="h-3.5 w-24 bg-slate-200 rounded" />
          </div>
          <div className="h-8 sm:h-10 w-4/5 bg-slate-200 rounded-xl" />
          <div className="h-4 w-2/3 bg-slate-100 rounded mt-3" />
        </div>

        {/* 4 Cards Skeleton Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-64 rounded-3xl bg-slate-50 border border-slate-100 p-6 flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-200" />
              <div className="space-y-2.5">
                <div className="h-4 w-3/4 bg-slate-200 rounded" />
                <div className="h-3 w-full bg-slate-100 rounded" />
                <div className="h-3 w-5/6 bg-slate-100 rounded" />
              </div>
              <div className="h-8 w-28 bg-slate-200 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

