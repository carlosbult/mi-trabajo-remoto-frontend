export type CandidateStatus =
  | 'registered'
  | 'cv_uploaded'
  | 'test_completed'
  | 'interview_scheduled'
  | 'interview_completed'
  | 'scored'
  | 'certified';

export type RoleType = 'accountant' | 'admin_assistant' | 'va' | 'web_developer';

export interface Candidate {
  id: number;
  name: string;
  country: string;
  timezone: string;
  role_type: RoleType;
  status: CandidateStatus;
  cv_url?: string;
  created_at: string;
  updated_at: string;
}

export interface CandidateCreate {
  name: string;
  country: string;
  timezone: string;
  role_type: RoleType;
}

export interface CandidateUpdate {
  name?: string;
  country?: string;
  timezone?: string;
  role_type?: RoleType;
}

export interface ParsedCV {
  summary?: string;
  skills: string[];
  experience: Experience[];
  education: string[];
  languages: string[];
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description?: string;
}

export interface CandidateProfile {
  parsed_cv: ParsedCV;
  skills: string[];
  experience_years: number;
  education: string[];
  languages: string[];
}

export interface CVParsedResponse {
  candidate_id: number;
  parsed_data: ParsedCV;
  skills: string[];
  experience_years: number;
}

export interface CVUploadResponse {
  message: string;
  filename: string;
  url: string;
}
