export type InterviewStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'error';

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

export interface StartBotResponse {
  success: boolean;
  message: string;
  interview_id: number;
  candidate_id: number;
  has_context: boolean;
}

export interface BotStatusResponse {
  interview_id: number;
  bot_connected: boolean;
  interview_status: InterviewStatus;
  error_message: string;
  participants_count: number;
}

export interface ResetInterviewResponse {
  success: boolean;
  interview_id: number;
  previous_status: string;
  new_status: string;
  message: string;
}

export interface EndInterviewResponse {
  success: boolean;
  interview_id: number;
  status: string;
  message: string;
  transcript_saved: boolean;
  room_deleted: boolean;
}
