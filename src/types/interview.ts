export type InterviewStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export interface Interview {
  id: number;
  scheduled_at: string;
  status: InterviewStatus;
  room_url?: string;
  transcript_text?: string;
  analysis?: Record<string, unknown>;
  duration_seconds?: number;
  created_at: string;
}

export interface InterviewSchedule {
  scheduled_at: string;
}

export interface JoinInterviewResponse {
  room_url: string;
  token: string;
}

export interface TranscriptResponse {
  interview_id: number;
  text: string;
  analysis: Record<string, unknown>;
}
