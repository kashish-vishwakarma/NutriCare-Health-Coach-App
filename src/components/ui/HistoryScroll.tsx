'use client';
import { motion } from 'framer-motion';

export interface HistoryItem {
  id: string;
  createdAt: string;
  craving: string;
  goal: string;
  response: {
    swap: string;
  };
}

export function HistoryScroll({ items }: { items: HistoryItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full">
      <h3 className="font-lora text-xl font-medium mb-4 text-[var(--color-text-primary)]">Your Past Swaps</h3>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x" role="list" aria-label="History of past recommendations">
        {items.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="snap-start shrink-0 w-[280px] glass-card p-5"
            role="listitem"
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs text-[var(--color-text-secondary)]">
                {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
              <span className="text-[10px] uppercase tracking-wider bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-2 py-1 rounded-full font-semibold">
                {item.goal}
              </span>
            </div>
            <p className="font-medium text-sm text-[var(--color-text-primary)] mb-1 " title={item.craving}>
              Craved: <span className="text-[var(--color-text-secondary)] font-normal">{item.craving.length > 25 ? item.craving.slice(0, 25) + '...' : item.craving}</span>
            </p>
            <p className="font-medium text-base text-[var(--color-primary)]">
              &rarr; {item.response.swap}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
