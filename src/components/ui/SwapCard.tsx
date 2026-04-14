'use client';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

interface SwapCardProps {
  swap: string;
}

export function SwapCard({ swap }: SwapCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="glass-card flex flex-col items-center justify-center p-8 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center mb-4 text-[var(--color-primary)]">
        <Leaf size={32} />
      </div>
      <h3 className="font-lora text-2xl font-medium mb-2">The Perfect Swap</h3>
      <p className="font-inter text-lg text-[var(--color-text-secondary)]">
        {swap}
      </p>
    </motion.div>
  );
}
