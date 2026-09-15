import { useAuth } from '@/context/AuthContext';

/**
 * Convenience hook — returns role booleans so components
 * don't need to import and compare UserRole strings manually.
 */
export function useRole() {
  const { role, loading } = useAuth();
  return {
    role,
    loading,
    isAdmin:  role === 'hospital_admin',
    isDoctor: role === 'doctor',
    hasRole:  role !== null,
  };
}
