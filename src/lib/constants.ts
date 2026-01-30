export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
export const DAILY_DOMAIN = process.env.NEXT_PUBLIC_DAILY_DOMAIN || '';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  TESTS: '/tests',
  TEST_DETAIL: (id: string | number) => `/tests/${id}`,
  TEST_RESULTS: '/tests/results',
  OFFERS: '/offers',
  OFFER_DETAIL: (id: string | number) => `/offers/${id}`,
  APPLICATIONS: '/applications',
  INTERVIEWS: '/interviews',
  INTERVIEW_SCHEDULE: '/interviews/schedule',
  INTERVIEW_DETAIL: (id: string | number) => `/interviews/${id}`,
  INTERVIEW_ROOM: (id: string | number) => `/interviews/${id}/room`,
  SCORE: '/score',
} as const;

export const NAV_ITEMS = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: 'LayoutDashboard' },
  { label: 'Mi Perfil', href: ROUTES.PROFILE, icon: 'User' },
  { label: 'Tests', href: ROUTES.TESTS, icon: 'ClipboardList' },
  { label: 'Ofertas', href: ROUTES.OFFERS, icon: 'Briefcase' },
  { label: 'Mis Aplicaciones', href: ROUTES.APPLICATIONS, icon: 'FileText' },
  { label: 'Entrevistas', href: ROUTES.INTERVIEWS, icon: 'Video' },
  { label: 'Mi Score', href: ROUTES.SCORE, icon: 'Award' },
] as const;

export const CANDIDATE_STATUS_LABELS: Record<string, string> = {
  registered: 'Registrado',
  cv_uploaded: 'CV Subido',
  test_completed: 'Test Completado',
  interview_scheduled: 'Entrevista Programada',
  interview_completed: 'Entrevista Completada',
  scored: 'Evaluado',
  certified: 'Certificado',
};

export const CANDIDATE_STATUS_COLORS: Record<string, string> = {
  registered: 'bg-gray-500',
  cv_uploaded: 'bg-blue-500',
  test_completed: 'bg-yellow-500',
  interview_scheduled: 'bg-purple-500',
  interview_completed: 'bg-indigo-500',
  scored: 'bg-orange-500',
  certified: 'bg-green-500',
};

export const ROLE_TYPE_LABELS: Record<string, string> = {
  accountant: 'Contador',
  admin_assistant: 'Asistente Administrativo',
  va: 'Asistente Virtual',
  web_developer: 'Desarrollador Web',
};

export const RECOMMENDATION_LABELS: Record<string, string> = {
  strong_yes: 'Altamente Recomendado',
  yes: 'Recomendado',
  maybe: 'Consideración',
  no: 'No Recomendado',
};

export const RECOMMENDATION_COLORS: Record<string, string> = {
  strong_yes: 'bg-green-600',
  yes: 'bg-green-500',
  maybe: 'bg-yellow-500',
  no: 'bg-red-500',
};
