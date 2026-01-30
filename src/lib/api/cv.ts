import { apiClient } from './client';
import { CVParsedResponse, CVUploadResponse } from '@/types';

export const cvApi = {
  uploadCV: async (file: File): Promise<CVUploadResponse> => {
    return apiClient.uploadFile<CVUploadResponse>('/cv/upload', file, 'file');
  },

  getParsedCV: async (): Promise<CVParsedResponse> => {
    return apiClient.get<CVParsedResponse>('/cv/parsed');
  },
};
