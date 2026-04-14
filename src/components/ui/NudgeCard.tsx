'use client';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface NudgeCardProps {
  nudge: string;
}

export function NudgeCard({ nudge }: NudgeCardProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="glass-card bg-[var(--color-accent)]/10 border-[var(--color-accent)]/30 p-6 flex items-start gap-4"
    >
      <div className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)]">
        <Zap size={24} />
      </div>
      <div>
        <h4 className="font-lora text-lg font-medium mb-1 shrink-0" style={{ color: 'var(--color-accent)' }}>Quick Nudge</h4>
        <p className="font-inter text-base text-[var(--color-text-secondary)]">
          {nudge}
        </p>
      </div>
    </motion.div>
  );
}
