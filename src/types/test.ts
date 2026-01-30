export interface PsychometricTest {
  id: number;
  name: string;
  description?: string;
  duration_minutes?: number;
  questions: TestQuestion[];
  is_active: boolean;
}

export interface TestQuestion {
  id: number;
  text: string;
  type: 'multiple_choice' | 'scale' | 'text';
  options?: string[];
  dimension?: string;
  reverse_scored?: boolean;
}

export interface TestSubmit {
  answers: Record<string, string | number>;
}

export interface TestScores {
  // Big Five dimensions
  openness?: number;
  conscientiousness?: number;
  extraversion?: number;
  agreeableness?: number;
  neuroticism?: number;
  // Remote Work competencies
  self_management?: number;
  communication?: number;
  technology?: number;
  time_management?: number;
  adaptability?: number;
  // Overall fit score
  remote_work_fit?: number;
  // AI-generated insights
  ai_summary?: string;
  strengths?: string[];
  development_areas?: string[];
  // Allow other dynamic keys for backward compatibility
  [key: string]: number | string | string[] | undefined;
}

export interface TestResult {
  id: number;
  test_name: string;
  scores: TestScores;
  completed_at: string;
}
