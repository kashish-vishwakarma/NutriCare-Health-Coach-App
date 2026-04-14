import { HistoryItem } from '../components/ui/HistoryScroll';

export interface CoachResponse {
  validation: string;
  analysis: string;
  swap: string;
  nudge: string;
}

// Ensure Agent 4 can easily map out backend fetch logics here
export async function analyzeCraving(craving: string, context: string, goal: string): Promise<CoachResponse> {
  // Placeholder mock response for UI testing
  await new Promise(r => setTimeout(r, 1500)); // Simulate API delay
  return {
    validation: "It completely makes sense that you're craving this right now.",
    analysis: `Often, when we are ${context.toLowerCase()}, our body looks for quick energy hits.`,
    swap: "Try a handful of almonds and a small piece of dark chocolate instead.",
    nudge: "Take 3 deep breaths and wait 2 minutes before grabbing anything."
  };
}

export async function getCravingHistory(userId: string): Promise<HistoryItem[]> {
  // Placeholder mock
  return [
    {
      id: 'mock-1',
      createdAt: new Date().toISOString(),
      craving: 'I really need something sweet',
      goal: 'Weight loss',
      response: { swap: 'Try a handful of almonds and dark chocolate.' }
    }
  ];
}

export async function saveSwap(swap: any): Promise<void> {
  // Placeholder mock
  console.log('Swap saved', swap);
}
