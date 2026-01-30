export * from './user';
export * from './candidate';
export * from './interview';
export * from './offer';
export * from './test';
export * from './score';

export interface ApiError {
  detail: string;
  status?: number;
}
