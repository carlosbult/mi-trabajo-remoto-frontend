import { apiClient } from './client';
import { Score } from '@/types';

export const scoringApi = {
  getMyScore: async (): Promise<Score> => {
    return apiClient.get<Score>('/scoring/me');
  },

  getCandidateScore: async (candidateId: number): Promise<Score> => {
    return apiClient.get<Score>(`/scoring/${candidateId}`);
  },
};
