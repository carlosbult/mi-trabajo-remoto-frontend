export interface Offer {
  id: number;
  title: string;
  description: string;
  employee_profile?: string;
  seniority_level?: string;
  required_skills: string[];
  preferred_skills: string[];
  min_experience_years: number;
  max_experience_years?: number;
  work_schedule?: string;
  timezone_preference?: string;
  hours_per_week: number;
  company_name?: string;
  company_description?: string;
  company_website?: string;
  job_type: string;
  benefits: string[];
  requirements?: string[];
  salary_range?: string;
  location: string;
  role_type: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export type ApplicationStatus = 'applied' | 'reviewing' | 'accepted' | 'rejected';

export interface Application {
  id: number;
  offer_title: string;
  status: ApplicationStatus;
  applied_at: string;
}
