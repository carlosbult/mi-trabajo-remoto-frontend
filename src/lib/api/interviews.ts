import { apiClient } from './client';
import {
  Interview,
  InterviewSchedule,
  JoinInterviewResponse,
  TranscriptResponse,
  StartBotResponse,
  BotStatusResponse,
  ResetInterviewResponse,
  EndInterviewResponse
} from '@/types';

export const interviewsApi = {
  getMyInterviews: async (): Promise<Interview[]> => {
    return apiClient.get<Interview[]>('/interviews/');
  },

  scheduleInterview: async (data: InterviewSchedule): Promise<Interview> => {
    return apiClient.post<Interview>('/interviews/schedule', data);
  },

  joinInterview: async (id: number): Promise<JoinInterviewResponse> => {
    return apiClient.get<JoinInterviewResponse>(`/interviews/${id}/join`);
  },

  startBot: async (id: number): Promise<StartBotResponse> => {
    return apiClient.post<StartBotResponse>(`/interviews/${id}/start`);
  },

  getBotStatus: async (id: number): Promise<BotStatusResponse> => {
    return apiClient.get<BotStatusResponse>(`/interviews/${id}/bot-status`);
  },

  getTranscript: async (id: number): Promise<TranscriptResponse> => {
    return apiClient.get<TranscriptResponse>(`/interviews/${id}/transcript`);
  },

  resetInterview: async (id: number): Promise<ResetInterviewResponse> => {
    return apiClient.post<ResetInterviewResponse>(`/interviews/${id}/reset-status`);
  },

  endInterview: async (id: number): Promise<EndInterviewResponse> => {
    return apiClient.post<EndInterviewResponse>(`/interviews/${id}/end`);
  },
};
