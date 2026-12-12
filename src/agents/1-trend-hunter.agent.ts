/**
 * Trend Hunter Agent
 * In production this would call TikTok Creative Center, Google Trends,
 * Takealot bestsellers, and social listening APIs.
 * For this build it returns a curated seed set based on 2026 SA trends.
 */
export interface TrendSignal {
  keyword: string;
  category: string;
  demandScore: number; // 0–100
  competitionScore: number; // 0–100
}

export async function trendHunterAgent(): Promise<TrendSignal[]> {
  return [
    { keyword: 'solar rechargeable LED lamp', category: 'load-shedding', demandScore: 92, competitionScore: 34 },
    { keyword: '20000mAh power bank', category: 'load-shedding', demandScore: 90, competitionScore: 41 },
    { keyword: 'dog harness no-pull', category: 'pet', demandScore: 85, competitionScore: 28 },
    { keyword: 'slow feeder dog bowl', category: 'pet', demandScore: 78, competitionScore: 22 },
    { keyword: 'kitchen drawer organiser', category: 'home', demandScore: 81, competitionScore: 30 },
    { keyword: 'portable camping lantern', category: 'outdoor', demandScore: 76, competitionScore: 25 },
    { keyword: 'USB rechargeable fan', category: 'load-shedding', demandScore: 88, competitionScore: 37 },
    { keyword: 'pet grooming glove', category: 'pet', demandScore: 72, competitionScore: 19 },
    { keyword: 'car phone holder magnetic', category: 'mobile', demandScore: 74, competitionScore: 33 },
    { keyword: 'solar garden light 2-pack', category: 'home', demandScore: 70, competitionScore: 21 },
  ];
}
