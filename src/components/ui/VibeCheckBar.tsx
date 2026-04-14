'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import clsx from 'clsx';

const CONTEXTS = ['At my desk', 'Post-gym', 'Late night', 'On the go'];
const GOALS = ['Weight loss', 'High energy', 'Build muscle', 'Feel better'];

export function VibeCheckBar({ onSubmit, isLoading }: { onSubmit: (data: any) => void, isLoading: boolean }) {
  const [craving, setCraving] = useState('');
  const [context, setContext] = useState('');
  const [goal, setGoal] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!craving || !context || !goal) return;
    onSubmit({ craving, context, goal });
  };

  const spring = { type: "spring", stiffness: 300, damping: 30 };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="glass-card flex flex-col p-6 w-full gap-6 sticky bottom-0 md:static z-40 rounded-t-3xl md:rounded-3xl border-x-0 border-b-0 md:border md:border-b"
      layout
      transition={spring}
    >
      <div>
        <label htmlFor="craving" className="font-inter text-[13px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] font-medium mb-2 block">
          How are you feeling?
        </label>
        <div className="relative">
          <input
            id="craving"
            type="text"
            className="w-full pill-input py-4 pl-4 pr-14 text-base focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none"
            placeholder="I really need something sweet..."
            value={craving}
            onChange={(e) => setCraving(e.target.value)}
            disabled={isLoading}
            aria-label="Enter your craving"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            transition={spring}
            disabled={isLoading || !craving || !context || !goal}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none"
            aria-label="Submit craving"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>

      <div>
        <span className="font-inter text-[13px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] font-medium mb-2 block">Context</span>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x" role="radiogroup" aria-label="Select context">
          {CONTEXTS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setContext(c)}
              role="radio"
              aria-checked={context === c}
              className={clsx(
                "snap-start shrink-0 px-4 py-2 rounded-full border text-sm font-medium transition-colors focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none",
                context === c 
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-[var(--surface-color)] border-[var(--border-color)] text-[var(--fg-color)] hover:bg-[var(--color-background)]"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="font-inter text-[13px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] font-medium mb-2 block">Goal</span>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x" role="radiogroup" aria-label="Select goal">
          {GOALS.map(g => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              role="radio"
              aria-checked={goal === g}
              className={clsx(
                "snap-start shrink-0 px-4 py-2 rounded-full border text-sm font-medium transition-colors focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none",
                goal === g 
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-[var(--surface-color)] border-[var(--border-color)] text-[var(--fg-color)] hover:bg-[var(--color-background)]"
              )}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
    </motion.form>
  );
}
