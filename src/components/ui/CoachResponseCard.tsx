'use client';
import { motion } from 'framer-motion';
import { Heart, Activity } from 'lucide-react';
import { SwapCard } from './SwapCard';
import { NudgeCard } from './NudgeCard';

interface ResponseProps {
  response: {
    validation: string;
    analysis: string;
    swap: string;
    nudge: string;
  };
}

export function CoachResponseCard({ response }: ResponseProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show" 
      className="flex flex-col gap-6"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
    >
      <motion.div variants={item} className="glass-card p-6 flex gap-4">
        <div className="w-12 h-12 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center shrink-0">
          <Heart size={24} className="text-[var(--color-primary)]" />
        </div>
        <div>
          <h4 className="font-lora text-lg font-medium mb-1">Validation</h4>
          <p className="font-inter text-[var(--color-text-secondary)]">{response.validation}</p>
        </div>
      </motion.div>

      <motion.div variants={item} className="glass-card p-6 flex gap-4">
        <div className="w-12 h-12 bg-black/5 dark:bg-white/5 rounded-full flex items-center justify-center shrink-0">
          <Activity size={24} className="text-[var(--color-primary)]" />
        </div>
        <div>
          <h4 className="font-lora text-lg font-medium mb-1">Analysis</h4>
          <p className="font-inter text-[var(--color-text-secondary)]">{response.analysis}</p>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <SwapCard swap={response.swap} />
      </motion.div>

      <motion.div variants={item}>
        <NudgeCard nudge={response.nudge} />
      </motion.div>
    </motion.div>
  );
}
