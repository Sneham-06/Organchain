export type UserRole = 'hospital_admin' | 'doctor';

export interface UserProfile {
  id: string;
  full_name: string | null;
  role: UserRole;
  hospital_name: string | null;
  phone_number: string | null;
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string | null;
  profile: UserProfile | null;
}
