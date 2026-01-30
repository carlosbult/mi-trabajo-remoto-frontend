export type RecommendationType = 'strong_yes' | 'yes' | 'maybe' | 'no';

export interface Score {
  id: number;
  overall_score: number;
  breakdown: Record<string, number>;
  recommendation: RecommendationType;
  reasoning: string;
  created_at: string;
  updated_at: string;
}
