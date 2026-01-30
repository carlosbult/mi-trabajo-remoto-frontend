import { apiClient } from './client';
import { PsychometricTest, TestSubmit, TestResult } from '@/types';

export const testsApi = {
  getTests: async (): Promise<PsychometricTest[]> => {
    return apiClient.get<PsychometricTest[]>('/tests/');
  },

  submitTest: async (testId: number, data: TestSubmit): Promise<TestResult> => {
    return apiClient.post<TestResult>(`/tests/${testId}/submit`, data);
  },

  getResults: async (): Promise<TestResult[]> => {
    return apiClient.get<TestResult[]>('/tests/results');
  },
};
