'use client';
import { useState, useEffect } from 'react';
import { VibeCheckBar } from '@/components/ui/VibeCheckBar';
import { CoachResponseCard } from '@/components/ui/CoachResponseCard';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { HistoryScroll, HistoryItem } from '@/components/ui/HistoryScroll';
import { analyzeCraving, getCravingHistory, CoachResponse } from '@/lib/api';

export default function AppPage() {
  const [response, setResponse] = useState<CoachResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    // Initial fetch history
    getCravingHistory('user').then(data => setHistory(data)).catch(console.error);
  }, []);

  const handleSubmit = async (data: { craving: string, context: string, goal: string }) => {
    setIsLoading(true);
    setResponse(null);
    try {
      const result = await analyzeCraving(data.craving, data.context, data.goal);
      setResponse(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 pb-24 md:pb-6 relative">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vibe Check (Desktop: Col 1 / Mobile: Sticky Bottom) */}
        <div className="lg:col-span-1 fixed bottom-0 left-0 right-0 md:static md:bottom-auto">
          <VibeCheckBar onSubmit={handleSubmit} isLoading={isLoading} />
        </div>

        {/* Output area */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {isLoading ? (
            <SkeletonLoader />
          ) : response ? (
            <CoachResponseCard response={response} />
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-4 text-3xl">☕</div>
              <h2 className="font-lora text-2xl font-medium mb-2">We're ready when you are.</h2>
              <p className="text-[var(--color-text-secondary)]">Log your craving to get a custom recommendation.</p>
            </div>
          )}
        </div>

        {/* History Scroll (Col Span 3) */}
        <div className="lg:col-span-3 mt-6">
          <HistoryScroll items={history} />
        </div>
      </div>
    </main>
  );
}
