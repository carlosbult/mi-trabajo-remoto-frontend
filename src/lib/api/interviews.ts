import { apiClient } from './client';
import { Interview, InterviewSchedule, JoinInterviewResponse, TranscriptResponse } from '@/types';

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

  startBot: async (id: number): Promise<{ message: string }> => {
    return apiClient.post<{ message: string }>(`/interviews/${id}/start`);
  },

  getTranscript: async (id: number): Promise<TranscriptResponse> => {
    return apiClient.get<TranscriptResponse>(`/interviews/${id}/transcript`);
  },
};
