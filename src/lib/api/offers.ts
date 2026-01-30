import { apiClient } from './client';
import { Offer, Application } from '@/types';

export const offersApi = {
  getOffers: async (): Promise<Offer[]> => {
    return apiClient.get<Offer[]>('/offers/', { skipAuth: true });
  },

  getOffer: async (id: number): Promise<Offer> => {
    return apiClient.get<Offer>(`/offers/${id}`, { skipAuth: true });
  },

  applyToOffer: async (offerId: number): Promise<Application> => {
    return apiClient.post<Application>(`/offers/${offerId}/apply`);
  },

  getMyApplications: async (): Promise<Application[]> => {
    return apiClient.get<Application[]>('/offers/my-applications');
  },
};
