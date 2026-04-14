'use client';

export function SkeletonLoader() {
  return (
    <div className="flex flex-col gap-6 w-full" aria-busy="true" aria-label="Loading recommendation">
      {[1, 2].map((i) => (
        <div key={i} className="glass-card p-6 flex gap-4 animate-pulse">
          <div className="w-12 h-12 bg-black/10 dark:bg-white/10 rounded-full shrink-0"></div>
          <div className="w-full">
            <div className="h-5 bg-black/10 dark:bg-white/10 rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-black/5 dark:bg-white/5 rounded w-full mb-1"></div>
            <div className="h-4 bg-black/5 dark:bg-white/5 rounded w-5/6"></div>
          </div>
        </div>
      ))}
      <div className="glass-card p-8 flex flex-col items-center animate-pulse">
        <div className="w-16 h-16 bg-black/10 dark:bg-white/10 rounded-full mb-4"></div>
        <div className="h-7 bg-black/10 dark:bg-white/10 rounded w-1/2 mb-3"></div>
        <div className="h-5 bg-black/5 dark:bg-white/5 rounded w-3/4"></div>
      </div>
      <div className="glass-card bg-[var(--color-accent)]/5 border-[var(--color-accent)]/20 p-6 flex gap-4 animate-pulse">
        <div className="w-12 h-12 bg-[var(--color-accent)]/10 rounded-full shrink-0"></div>
        <div className="w-full pt-1">
          <div className="h-5 bg-[var(--color-accent)]/20 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-[var(--color-accent)]/10 rounded w-full"></div>
        </div>
      </div>
    </div>
  );
}
