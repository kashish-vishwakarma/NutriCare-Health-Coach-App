'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LandingPage() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto w-full">
      <motion.div variants={container} initial="hidden" animate="show" className="w-full">
        <motion.div variants={item} className="mb-4">
          <span className="inline-flex items-center text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide">
            Meet your new Health Coach
          </span>
        </motion.div>
        
        <motion.h1 variants={item} className="font-lora text-4xl md:text-6xl font-semibold mb-6 text-[var(--color-text-primary)] leading-tight">
          Never Shame. <br/> Always Redirect.
        </motion.h1>
        
        <motion.p variants={item} className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-10 max-w-2xl mx-auto">
          NutriCare intercepts poor food choices in real-time by offering a personalized, craving-aware "Third Way" — a healthier alternative that actually satisfies what your body is asking for.
        </motion.p>
        
        <motion.div variants={item}>
          <Link 
            href="/app" 
            className="inline-flex items-center bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] transition-colors px-8 py-4 rounded-full font-inter font-medium text-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none"
          >
            Start Coaching Session
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
