// Organ type styles used across multiple components
export const ORGAN_STYLES: Record<string, { color: string; bg: string; border: string }> = {
  Kidney:   { color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',  border: 'rgba(14,165,233,0.2)' },
  Liver:    { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)' },
  Heart:    { color: '#fb7185', bg: 'rgba(251,113,133,0.1)', border: 'rgba(251,113,133,0.2)' },
  Lung:     { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.2)' },
  Pancreas: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.2)' },
};

export const ORGAN_TYPES = ['Kidney', 'Liver', 'Heart', 'Lung', 'Pancreas'] as const;

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export const URGENCY_LEVELS = ['critical', 'high', 'medium', 'low'] as const;

export const URGENCY_COLORS: Record<string, string> = {
  critical: '#fb7185',
  high:     '#fbbf24',
  medium:   '#22d3ee',
  low:      '#34d399',
};

export const USER_ROLES = {
  ADMIN:  'hospital_admin',
  DOCTOR: 'doctor',
} as const;

export const getApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    if (window.location.hostname.includes('builtwithrocket.new')) {
      return 'https://organchain9572back.builtwithrocket.new/api';
    }
  }
  return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api';
};

export const API_URL = typeof window !== 'undefined' ? getApiUrl() : (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api');
