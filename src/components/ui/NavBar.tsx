'use client';
import { Leaf, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export function NavBar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check localStorage or system preference
    if (localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDark = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-[var(--border-color)] bg-[var(--bg-color)] sticky top-0 z-50">
      <div className="flex items-center gap-2 text-[var(--color-primary)] font-lora font-semibold text-xl">
        <Leaf size={24} aria-hidden="true" />
        <span className="text-[var(--fg-color)]">NutriCare</span>
      </div>
      
      <button 
        onClick={toggleDark}
        className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 outline-none"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </nav>
  );
}
