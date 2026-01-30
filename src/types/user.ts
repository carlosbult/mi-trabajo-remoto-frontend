export interface User {
  id: number;
  username: string;
  email: string;
  role: 'candidate' | 'admin';
  phone?: string;
}

export interface TokenPair {
  access: string;
  refresh: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  username: string;
  email: string;
  password: string;
  role?: 'candidate' | 'admin';
}
