import { apiClient } from './client';
import { Candidate, CandidateCreate, CandidateUpdate } from '@/types';

export const candidatesApi = {
  getMyProfile: async (): Promise<Candidate> => {
    return apiClient.get<Candidate>('/candidates/me');
  },

  createCandidate: async (data: CandidateCreate): Promise<Candidate> => {
    return apiClient.post<Candidate>('/candidates/', data);
  },

  updateMyProfile: async (data: CandidateUpdate): Promise<Candidate> => {
    return apiClient.put<Candidate>('/candidates/me', data);
  },

  getCandidate: async (id: number): Promise<Candidate> => {
    return apiClient.get<Candidate>(`/candidates/${id}`);
  },
};
